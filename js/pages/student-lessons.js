// Danh sách 14 bài giảng chia theo 4 cụm chương, tìm kiếm & lọc trạng thái tiến độ
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { renderLoading, renderEmpty, renderError, escapeHtml } from '../ui.js';

const root = document.getElementById('lessons-root');
const searchInput = document.getElementById('search-lessons');
const statusSelect = document.getElementById('filter-status');
const progressText = document.getElementById('lessons-progress-text');
const progressFill = document.getElementById('lessons-progress-fill');

const session = getSession();
let lessons = [];
let chapters = [];
let progressMap = new Map();

function statusBadge(status) {
  if (status === 'completed') return '<span class="badge badge-success">✓ Đã hoàn thành</span>';
  if (status === 'in_progress') return '<span class="badge badge-warning">Đang học</span>';
  return '<span class="badge">Chưa học</span>';
}

function renderList() {
  const q = searchInput.value.trim().toLowerCase();
  const statusFilter = statusSelect.value;

  const completedCount = lessons.filter((l) => progressMap.get(l.id)?.status === 'completed').length;
  const pct = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0;
  progressText.textContent = `${completedCount}/${lessons.length} bài (${pct}%)`;
  progressFill.style.width = `${pct}%`;

  const htmlParts = [];
  let matchedTotal = 0;

  for (const ch of chapters) {
    const chLessons = lessons.filter((l) => {
      if (!ch.lessonIds.includes(l.id)) return false;
      const st = progressMap.get(l.id)?.status || 'not_started';
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (q) {
        const hay = `${l.title} ${l.everydayTitle} ${l.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (chLessons.length === 0) continue;
    matchedTotal += chLessons.length;

    const cardsHtml = chLessons.map((l) => {
      const st = progressMap.get(l.id)?.status || 'not_started';
      return `
        <article class="card">
          <div class="row-between mb-2">
            <span class="badge badge-primary">Bài ${l.id}</span>
            ${statusBadge(st)}
          </div>
          <h3 class="card-title mb-2">${escapeHtml(l.title.replace(/^Bài\s+\d+:\s*/i, ''))}</h3>
          <p class="text-sm text-muted mb-4">${escapeHtml(l.summary || '')}</p>
          <div class="row-between">
            <a class="btn btn-primary btn-sm" href="lesson.html?id=${l.id}">Vào học →</a>
            <a class="btn btn-ghost btn-sm" href="game.html?lesson=${l.id}">🎲 Luyện tập</a>
          </div>
        </article>
      `;
    }).join('');

    htmlParts.push(`
      <section>
        <h2 class="section-heading">${escapeHtml(ch.title)}</h2>
        <p class="section-desc">${escapeHtml(ch.description)}</p>
        <div class="grid grid-3">${cardsHtml}</div>
      </section>
    `);
  }

  if (matchedTotal === 0) {
    renderEmpty(root, {
      title: 'Không tìm thấy bài giảng phù hợp',
      message: 'Hãy thử từ khóa khác hoặc đặt lại bộ lọc trạng thái.',
      actionText: 'Xóa bộ lọc',
      onAction: () => {
        searchInput.value = '';
        statusSelect.value = 'all';
        renderList();
      }
    });
    return;
  }

  root.innerHTML = htmlParts.join('');
}

async function init() {
  renderLoading(root, 5);
  try {
    const [ls, chs, prog] = await Promise.all([
      api.list('lessons'),
      api.list('chapters'),
      api.list('progress', { filter: { userId: session.id } })
    ]);
    lessons = ls;
    chapters = chs;
    progressMap = new Map(prog.map((p) => [Number(p.lessonId), p]));
    renderList();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

searchInput.addEventListener('input', renderList);
statusSelect.addEventListener('change', renderList);
init();
