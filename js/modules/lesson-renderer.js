// Module render trang bài giảng 2 chế độ (Học thuật <-> Đời thường) + nút Liên hệ đời thường + TOC sticky
// Tái sử dụng cho cả pages/student/lesson.html và pages/visitor/lesson-preview.html

import { renderMarkdown } from './markdown.js';
import { attachWiki, ensureGlossaryLoaded, getTermLabelMap } from './wiki-glossary.js';
import { escapeHtml } from '../ui.js';

const LESSON_MODE_KEY = 'statlens:lessonMode';

export function getSavedLessonMode() {
  return localStorage.getItem(LESSON_MODE_KEY) === 'everyday' ? 'everyday' : 'formal';
}

export function saveLessonMode(mode) {
  localStorage.setItem(LESSON_MODE_KEY, mode === 'everyday' ? 'everyday' : 'formal');
}

function renderKaTeX(container) {
  if (!container || typeof window.renderMathInElement !== 'function') return;
  window.renderMathInElement(container, {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false }
    ],
    throwOnError: false
  });
}

function renderFormalSection(sec, lessonId, termMap) {
  const blocksHtml = (sec.blocks || []).map((blk) => {
    const bodyHtml = renderMarkdown(blk.formalMd, { termMap, lessonId });
    if (blk.type === 'intro') {
      return `<div class="lesson-block block-intro">${bodyHtml}</div>`;
    }

    const realLifeHtml = blk.realLife
      ? `
        <details class="real-life-box" data-real-life>
          <summary>
            <span>💡 Liên hệ đời thường</span>
            ${blk.realLife.source === 'authored'
              ? '<span class="authored-tag">Biên soạn bổ sung</span>'
              : '<span class="authored-tag">Từ bản đời thường</span>'}
          </summary>
          <div class="real-life-content">
            ${renderMarkdown(blk.realLife.md, { termMap, lessonId })}
          </div>
        </details>
      `
      : '';

    return `
      <div class="lesson-block block-${escapeHtml(blk.type)}" data-block-id="${escapeHtml(blk.blockId)}">
        ${bodyHtml}
        ${realLifeHtml}
      </div>
    `;
  }).join('');

  return `
    <section class="lesson-section" id="${escapeHtml(sec.anchorId)}" data-section-key="${escapeHtml(sec.key)}">
      <h2>${escapeHtml(sec.title)}</h2>
      ${blocksHtml}
    </section>
  `;
}

function renderEverydaySection(sec, lessonId, termMap) {
  const bodyHtml = renderMarkdown(sec.everydayMd, { termMap, lessonId });
  return `
    <section class="lesson-section" id="${escapeHtml(sec.anchorId)}" data-section-key="${escapeHtml(sec.key)}">
      <h2>${escapeHtml(sec.everydayTitle || sec.title)}</h2>
      ${bodyHtml}
    </section>
  `;
}

export async function mountLessonReader({
  lesson,
  articleEl,
  tocEl,
  modeButtons,
  toggleAllBtn,
  progressFillEl
}) {
  await ensureGlossaryLoaded();
  const termMap = getTermLabelMap();
  let currentMode = getSavedLessonMode();
  let activeSectionKey = lesson.sections[0]?.key || '';
  let allExpanded = false;
  let observer = null;

  function renderToc() {
    if (!tocEl) return;
    tocEl.innerHTML = lesson.sections.map((s) => {
      const label = currentMode === 'everyday' ? (s.everydayTitle || s.title) : s.title;
      return `<li><a class="toc-link${s.key === activeSectionKey ? ' active' : ''}" href="#${escapeHtml(s.anchorId)}" data-toc-key="${escapeHtml(s.key)}">${escapeHtml(label)}</a></li>`;
    }).join('');
  }

  function observeSections() {
    if (observer) observer.disconnect();
    const sections = articleEl.querySelectorAll('.lesson-section');
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeSectionKey = entry.target.dataset.sectionKey;
            tocEl?.querySelectorAll('.toc-link').forEach((a) => {
              a.classList.toggle('active', a.dataset.tocKey === activeSectionKey);
            });
          }
        }
      },
      { rootMargin: '-120px 0px -65% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  function updateToolbarState() {
    modeButtons.forEach((btn) => {
      const isCurrent = btn.dataset.mode === currentMode;
      btn.classList.toggle('active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
    if (toggleAllBtn) {
      toggleAllBtn.classList.toggle('hidden', currentMode !== 'formal');
      toggleAllBtn.textContent = allExpanded ? 'Thu gọn liên hệ đời thường' : 'Mở tất cả liên hệ đời thường';
    }
  }

  function renderContent(preserveSectionKey = null) {
    const html = lesson.sections
      .map((sec) =>
        currentMode === 'everyday'
          ? renderEverydaySection(sec, lesson.id, termMap)
          : renderFormalSection(sec, lesson.id, termMap)
      )
      .join('');

    articleEl.innerHTML = html;
    renderKaTeX(articleEl);
    attachWiki(articleEl);
    renderToc();
    updateToolbarState();
    observeSections();

    if (preserveSectionKey) {
      const target = articleEl.querySelector(`[data-section-key="${CSS.escape(preserveSectionKey)}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }
  }

  // Bắt sự kiện chuyển đổi chế độ Học thuật <-> Đời thường không reload & giữ vị trí đọc
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset.mode;
      if (nextMode === currentMode) return;
      const keepKey = activeSectionKey;
      currentMode = nextMode;
      allExpanded = false;
      saveLessonMode(currentMode);
      renderContent(keepKey);
    });
  });

  // Nút mở/thu gọn tất cả hộp Liên hệ đời thường
  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      allExpanded = !allExpanded;
      articleEl.querySelectorAll('details[data-real-life]').forEach((d) => {
        d.open = allExpanded;
      });
      updateToolbarState();
    });
  }

  // Thanh tiến độ đọc phía trên cùng
  if (progressFillEl) {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 100;
      progressFillEl.style.width = `${pct.toFixed(1)}%`;
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
  }

  renderContent();

  // Nếu URL có #anchor (nhảy từ Smart Wiki hoặc Mini Game) -> cuộn tới mục đích và highlight 2s
  if (window.location.hash) {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const el = document.getElementById(targetId);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('anchor-highlight');
        setTimeout(() => el.classList.remove('anchor-highlight'), 2400);
      }, 120);
    }
  }
}
