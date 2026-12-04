// Trang biên tập bài giảng 2 chế độ của Giảng viên + xem trước Học thuật / Đời thường
import { api } from '../api.js';
import { renderMarkdown } from '../modules/markdown.js';
import { renderLoading, renderError, escapeHtml, toast } from '../ui.js';

const lessonSel = document.getElementById('ed-lesson');
const sectionSel = document.getElementById('ed-section');
const formWrap = document.getElementById('editor-form-wrap');
const previewEl = document.getElementById('editor-preview');
const saveBtn = document.getElementById('btn-save-section');

let lessons = [];
let currentLesson = null;
let currentSectionIdx = 0;
let previewMode = 'formal';

function renderKaTeX(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  window.renderMathInElement(el, {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false }
    ],
    throwOnError: false
  });
}

function populateSections() {
  sectionSel.innerHTML = currentLesson.sections
    .map((s, idx) => `<option value="${idx}">${escapeHtml(s.title)}</option>`)
    .join('');
  currentSectionIdx = 0;
  renderEditorAndPreview();
}

function renderPreview() {
  const sec = currentLesson.sections[currentSectionIdx];
  if (!sec) return;

  if (previewMode === 'everyday') {
    previewEl.innerHTML = `
      <h3>${escapeHtml(sec.everydayTitle || sec.title)}</h3>
      ${renderMarkdown(sec.everydayMd, { lessonId: currentLesson.id })}
    `;
  } else {
    const blocksHtml = (sec.blocks || []).map((blk) => `
      <div class="lesson-block block-${escapeHtml(blk.type)}">
        ${renderMarkdown(blk.formalMd, { lessonId: currentLesson.id })}
        ${blk.realLife ? `
          <details class="real-life-box" open>
            <summary><span>💡 Liên hệ đời thường</span><span class="authored-tag">${blk.realLife.source === 'authored' ? 'Biên soạn bổ sung' : 'Bản đời thường'}</span></summary>
            <div class="real-life-content">${renderMarkdown(blk.realLife.md, { lessonId: currentLesson.id })}</div>
          </details>
        ` : ''}
      </div>
    `).join('');
    previewEl.innerHTML = `<h3>${escapeHtml(sec.title)}</h3>${blocksHtml}`;
  }
  renderKaTeX(previewEl);
}

function renderEditorAndPreview() {
  const sec = currentLesson.sections[currentSectionIdx];
  if (!sec) return;

  const editableBlocks = (sec.blocks || []).filter((b) => b.type !== 'intro');
  formWrap.innerHTML = `
    <h2 class="card-title mb-4">Nội dung mục ${escapeHtml(sec.key)}</h2>
    <div class="form-group">
      <label class="form-label" for="ed-everyday-title">Tiêu đề bản Đời thường</label>
      <input class="form-input" id="ed-everyday-title" value="${escapeHtml(sec.everydayTitle || sec.title)}">
    </div>
    <div class="form-group">
      <label class="form-label" for="ed-everyday-md">Nội dung Markdown bản Đời thường</label>
      <textarea class="form-textarea mono" id="ed-everyday-md" rows="8">${escapeHtml(sec.everydayMd)}</textarea>
    </div>
    <h3 class="card-title mt-4 mb-2">Hộp 💡 Liên hệ đời thường cho từng block (${editableBlocks.length})</h3>
    <div class="stack">
      ${editableBlocks.map((b) => `
        <div class="form-group">
          <label class="form-label" for="rl-${b.blockId}">${escapeHtml(b.label)} <span class="badge">${b.type}</span></label>
          <textarea class="form-textarea" id="rl-${b.blockId}" data-rl-block="${b.blockId}" rows="3">${escapeHtml(b.realLife?.md || '')}</textarea>
        </div>
      `).join('')}
    </div>
  `;

  formWrap.querySelector('#ed-everyday-title').addEventListener('input', (e) => {
    sec.everydayTitle = e.target.value;
    renderPreview();
  });
  formWrap.querySelector('#ed-everyday-md').addEventListener('input', (e) => {
    sec.everydayMd = e.target.value;
    renderPreview();
  });
  formWrap.querySelectorAll('[data-rl-block]').forEach((ta) => {
    ta.addEventListener('input', () => {
      const blk = sec.blocks.find((b) => b.blockId === ta.dataset.rlBlock);
      if (blk) {
        blk.realLife = { md: ta.value, source: blk.realLife?.source || 'authored' };
        renderPreview();
      }
    });
  });

  renderPreview();
}

lessonSel.addEventListener('change', () => {
  currentLesson = lessons.find((l) => String(l.id) === lessonSel.value);
  populateSections();
});

sectionSel.addEventListener('change', () => {
  currentSectionIdx = Number(sectionSel.value);
  renderEditorAndPreview();
});

document.querySelectorAll('[data-preview-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    previewMode = btn.dataset.previewMode;
    document.querySelectorAll('[data-preview-mode]').forEach((b) => b.classList.toggle('active', b.dataset.previewMode === previewMode));
    renderPreview();
  });
});

saveBtn.addEventListener('click', async () => {
  if (!currentLesson) return;
  await api.update('lessons', currentLesson.id, { sections: currentLesson.sections });
  toast(`Đã lưu thay đổi cho ${currentLesson.title}!`, 'success');
});

async function init() {
  renderLoading(formWrap, 5);
  try {
    lessons = await api.list('lessons');
    lessonSel.innerHTML = lessons.map((l) => `<option value="${l.id}">${escapeHtml(l.title)}</option>`).join('');
    currentLesson = lessons[0];
    populateSections();
  } catch (err) {
    renderError(formWrap, { message: err.message, onRetry: init });
  }
}

init();
