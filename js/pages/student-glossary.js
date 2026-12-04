// Trang Từ điển XSTK A-Z: tìm kiếm realtime, lọc theo Bài 1-14 và mở Smart Wiki Drawer
import { api } from '../api.js';
import { ensureGlossaryLoaded, openDrawer } from '../modules/wiki-glossary.js';
import { renderLoading, renderEmpty, renderError, escapeHtml } from '../ui.js';

const root = document.getElementById('glossary-root');
const searchInput = document.getElementById('glossary-search');
const lessonFilter = document.getElementById('glossary-lesson-filter');
const countBadge = document.getElementById('glossary-count');

let items = [];

for (let i = 1; i <= 14; i++) {
  const opt = document.createElement('option');
  opt.value = String(i);
  opt.textContent = `Bài ${i}`;
  lessonFilter.appendChild(opt);
}

function renderList() {
  const q = searchInput.value.trim().toLowerCase();
  const lessonVal = lessonFilter.value;

  const filtered = items
    .filter((g) => {
      if (lessonVal !== 'all' && String(g.lessonId) !== lessonVal) return false;
      if (q) {
        const hay = `${g.term} ${(g.aliases || []).join(' ')} ${g.shortDesc} ${g.example}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => a.term.localeCompare(b.term, 'vi'));

  countBadge.textContent = `${filtered.length} thuật ngữ`;

  if (filtered.length === 0) {
    root.className = '';
    renderEmpty(root, {
      title: 'Không tìm thấy thuật ngữ nào',
      message: 'Hãy thử từ khóa khác hoặc chọn lại tất cả 14 bài.',
      actionText: 'Đặt lại tìm kiếm',
      onAction: () => {
        searchInput.value = '';
        lessonFilter.value = 'all';
        renderList();
      }
    });
    return;
  }

  root.className = 'grid grid-2';
  root.innerHTML = filtered.map((g) => `
    <article class="card">
      <div class="row-between mb-2">
        <h2 class="card-title">${escapeHtml(g.term)}</h2>
        <span class="badge badge-primary">Bài ${g.lessonId}</span>
      </div>
      ${(g.aliases || []).length ? `<p class="text-xs text-muted mb-2">Cũng gọi là: ${g.aliases.map(escapeHtml).join(', ')}</p>` : ''}
      <p class="text-sm mb-2">${escapeHtml(g.shortDesc)}</p>
      ${g.formula ? `<div class="wiki-formula-box">$$${g.formula}$$</div>` : ''}
      <div class="row-between mt-4">
        <button type="button" class="btn btn-outline btn-sm" data-open-term="${escapeHtml(g.id)}">Xem ví dụ &amp; liên kết</button>
        <a class="text-sm" href="lesson.html?id=${g.lessonId}#${escapeHtml(g.anchorId)}">Đi tới Bài ${g.lessonId} →</a>
      </div>
    </article>
  `).join('');

  if (typeof window.renderMathInElement === 'function') {
    window.renderMathInElement(root, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }

  root.querySelectorAll('[data-open-term]').forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn.dataset.openTerm, btn));
  });
}

async function init() {
  renderLoading(root, 4);
  try {
    await ensureGlossaryLoaded();
    items = await api.list('glossary');
    for (let i = 0; i < 20; i++) {
      if (typeof window.renderMathInElement === 'function') break;
      await new Promise((r) => setTimeout(r, 50));
    }
    renderList();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

searchInput.addEventListener('input', renderList);
lessonFilter.addEventListener('change', renderList);
init();
