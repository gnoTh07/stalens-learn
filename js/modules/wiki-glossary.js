// Module Smart Wiki & Glossary 2 lớp (độc lập, tái sử dụng cho mọi trang bài giảng & từ điển)
// Lớp 1 Desktop: Hover (220ms) hiện Preview Popover có chống tràn viewport; Click mở Side Drawer
// Lớp 1 Mobile/Tablet (<1024px): Tap mở Bottom Sheet trượt từ dưới lên
// Lớp 2: Link "Xem đầy đủ tại Bài X →" (#anchor) + thẻ "Khái niệm liên quan" duyệt ngay trong Drawer

import { api } from '../api.js';
import { pageUrl } from '../paths.js';
import { escapeHtml } from '../ui.js';

const HOVER_DELAY_MS = 220;

let glossaryMap = new Map();
let loaded = false;
let popoverEl = null;
let drawerEl = null;
let backdropEl = null;
let hoverTimer = null;
let hideTimer = null;
let lastTriggerEl = null;

function renderKaTeXIn(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  } catch {
    // Bỏ qua nếu KaTeX chưa sẵn sàng
  }
}

function ensureOverlayNodes() {
  if (!popoverEl) {
    popoverEl = document.createElement('div');
    popoverEl.className = 'wiki-popover';
    popoverEl.setAttribute('role', 'tooltip');
    popoverEl.addEventListener('mouseenter', () => clearTimeout(hideTimer));
    popoverEl.addEventListener('mouseleave', () => scheduleHidePopover());
    document.body.appendChild(popoverEl);
  }

  if (!backdropEl) {
    backdropEl = document.createElement('div');
    backdropEl.className = 'wiki-backdrop';
    backdropEl.addEventListener('click', closeDrawer);
    document.body.appendChild(backdropEl);
  }

  if (!drawerEl) {
    drawerEl = document.createElement('aside');
    drawerEl.className = 'wiki-drawer';
    drawerEl.setAttribute('role', 'dialog');
    drawerEl.setAttribute('aria-modal', 'true');
    drawerEl.setAttribute('aria-label', 'Chi tiết thuật ngữ Xác suất Thống kê');
    document.body.appendChild(drawerEl);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        hidePopover();
        closeDrawer();
      }
    });
  }
}

function positionPopover(triggerEl) {
  if (!popoverEl || !triggerEl) return;
  const rect = triggerEl.getBoundingClientRect();
  const popRect = popoverEl.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const margin = 10;

  // Mặc định đặt phía dưới từ khóa; nếu tràn đáy màn hình thì lật lên trên
  let top = rect.bottom + margin;
  if (top + popRect.height > vh - margin && rect.top - popRect.height - margin > margin) {
    top = rect.top - popRect.height - margin;
  }

  // Căn theo mép trái từ khóa; nếu tràn phải thì dịch sang trái
  let left = rect.left;
  if (left + popRect.width > vw - margin) {
    left = Math.max(margin, vw - popRect.width - margin);
  }
  if (left < margin) left = margin;

  popoverEl.style.top = `${Math.round(top)}px`;
  popoverEl.style.left = `${Math.round(left)}px`;
}

function showPopover(termId, triggerEl) {
  if (window.innerWidth < 1024) return;
  ensureOverlayNodes();
  const item = glossaryMap.get(termId);

  if (!item) {
    popoverEl.innerHTML = `
      <div class="wiki-popover-head">
        <h4 class="wiki-popover-title">Không tìm thấy thuật ngữ</h4>
      </div>
      <p class="text-muted text-xs">Mã thuật ngữ <code>${escapeHtml(termId)}</code> chưa có trong từ điển.</p>
    `;
  } else {
    const formulaHtml = item.formula
      ? `<div class="wiki-formula-box">$$${item.formula}$$</div>`
      : '';
    popoverEl.innerHTML = `
      <div class="wiki-popover-head">
        <h4 class="wiki-popover-title">${escapeHtml(item.term)}</h4>
        <span class="badge badge-primary">Bài ${item.lessonId}</span>
      </div>
      <p>${escapeHtml(item.shortDesc)}</p>
      ${formulaHtml}
      <div class="wiki-popover-foot">
        <span class="text-muted">Bấm vào từ để xem ví dụ đầy đủ</span>
        <a href="${pageUrl(`student/lesson.html?id=${item.lessonId}#${item.anchorId}`)}">Bài ${item.lessonId} →</a>
      </div>
    `;
  }

  popoverEl.classList.add('visible');
  renderKaTeXIn(popoverEl);
  positionPopover(triggerEl);
}

function hidePopover() {
  clearTimeout(hoverTimer);
  clearTimeout(hideTimer);
  popoverEl?.classList.remove('visible');
}

function scheduleHidePopover() {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => popoverEl?.classList.remove('visible'), 180);
}

export function openDrawer(termId, triggerEl = null) {
  ensureOverlayNodes();
  hidePopover();
  if (triggerEl) lastTriggerEl = triggerEl;

  const item = glossaryMap.get(termId);
  if (!item) {
    drawerEl.innerHTML = `
      <div class="wiki-drawer-head">
        <h3 class="card-title">Không tìm thấy thuật ngữ</h3>
        <button type="button" class="btn btn-ghost btn-sm" data-wiki-close aria-label="Đóng">×</button>
      </div>
      <div class="wiki-drawer-body">
        <p class="text-sm text-muted">Thuật ngữ <code>${escapeHtml(termId)}</code> hiện không tồn tại trong cơ sở dữ liệu.</p>
      </div>
    `;
  } else {
    const aliasesHtml = (item.aliases || []).length
      ? `<div class="text-xs text-muted">Tên gọi khác: ${item.aliases.map(escapeHtml).join(', ')}</div>`
      : '';
    const formulaHtml = item.formula
      ? `<div><div class="kpi-label mb-2">Công thức cốt lõi</div><div class="wiki-formula-box">$$${item.formula}$$</div></div>`
      : '';
    const relatedHtml = (item.relatedIds || [])
      .map((rid) => glossaryMap.get(rid))
      .filter(Boolean)
      .map((rel) => `<button type="button" class="wiki-related-chip" data-wiki-jump="${escapeHtml(rel.id)}">${escapeHtml(rel.term)}</button>`)
      .join('');

    drawerEl.innerHTML = `
      <div class="wiki-drawer-head">
        <div>
          <span class="badge badge-primary mb-2">${escapeHtml(item.lessonTitle || `Bài ${item.lessonId}`)}</span>
          <h3 class="card-title">${escapeHtml(item.term)}</h3>
          ${aliasesHtml}
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-wiki-close aria-label="Đóng bảng thuật ngữ">×</button>
      </div>
      <div class="wiki-drawer-body">
        <div>
          <div class="kpi-label mb-2">Giải thích đời thường</div>
          <p class="text-sm">${escapeHtml(item.shortDesc)}</p>
        </div>
        ${formulaHtml}
        <div class="wiki-example-box">
          <strong>💡 Ví dụ thực tế:</strong><br>
          ${escapeHtml(item.example)}
        </div>
        ${relatedHtml ? `
          <div>
            <div class="kpi-label mb-2">Khái niệm liên quan</div>
            <div class="wiki-related-list">${relatedHtml}</div>
          </div>
        ` : ''}
      </div>
      <div class="wiki-drawer-foot">
        <a class="btn btn-ghost btn-sm" href="${pageUrl('student/glossary.html')}">Mở Từ điển A–Z</a>
        <a class="btn btn-primary btn-sm" href="${pageUrl(`student/lesson.html?id=${item.lessonId}#${item.anchorId}`)}">Xem đầy đủ tại Bài ${item.lessonId} →</a>
      </div>
    `;
  }

  drawerEl.querySelector('[data-wiki-close]')?.addEventListener('click', closeDrawer);
  drawerEl.querySelectorAll('[data-wiki-jump]').forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn.dataset.wikiJump));
  });

  backdropEl.classList.add('open');
  drawerEl.classList.add('open');
  renderKaTeXIn(drawerEl);
  drawerEl.querySelector('[data-wiki-close]')?.focus();
}

export function closeDrawer() {
  backdropEl?.classList.remove('open');
  drawerEl?.classList.remove('open');
  if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
    lastTriggerEl.focus();
    lastTriggerEl = null;
  }
}

export async function ensureGlossaryLoaded() {
  if (loaded) return glossaryMap;
  const items = await api.list('glossary');
  glossaryMap = new Map((items || []).map((g) => [g.id, g]));
  loaded = true;
  return glossaryMap;
}

export function getTermLabelMap() {
  const obj = {};
  for (const [id, g] of glossaryMap.entries()) {
    obj[id] = g.term;
  }
  return obj;
}

// Gắn sự kiện delegation lên container chứa bài giảng
export async function attachWiki(container) {
  if (!container) return;
  await ensureGlossaryLoaded();
  if (container.dataset.wikiBound === '1') return;
  container.dataset.wikiBound = '1';

  container.addEventListener('mouseover', (e) => {
    const btn = e.target.closest('.wiki-term');
    if (!btn || window.innerWidth < 1024) return;
    clearTimeout(hideTimer);
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => showPopover(btn.dataset.termId, btn), HOVER_DELAY_MS);
  });

  container.addEventListener('mouseout', (e) => {
    const btn = e.target.closest('.wiki-term');
    if (!btn) return;
    clearTimeout(hoverTimer);
    scheduleHidePopover();
  });

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.wiki-term');
    if (!btn) return;
    e.preventDefault();
    openDrawer(btn.dataset.termId, btn);
  });
}
