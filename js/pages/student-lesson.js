// Trang chi tiết bài giảng: tải bài theo ?id=N, gắn lesson-renderer 2 chế độ + đánh dấu hoàn thành
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { mountLessonReader } from '../modules/lesson-renderer.js';
import { renderLoading, renderError, toast } from '../ui.js';

const params = new URLSearchParams(window.location.search);
const lessonId = Math.max(1, Math.min(14, Number(params.get('id')) || 1));

const titleEl = document.getElementById('lesson-title');
const summaryEl = document.getElementById('lesson-summary');
const articleEl = document.getElementById('lesson-article');
const tocEl = document.getElementById('lesson-toc-list');
const footerNavEl = document.getElementById('lesson-footer-nav');
const markBtn = document.getElementById('btn-mark-complete');
const practiceLink = document.getElementById('btn-practice-lesson');
const toggleAllBtn = document.getElementById('btn-toggle-all-reallife');
const progressFillEl = document.getElementById('reading-progress-fill');
const modeButtons = Array.from(document.querySelectorAll('.mode-btn'));

const session = getSession();
let progressRecord = null;

function updateMarkButton() {
  const isDone = progressRecord?.status === 'completed';
  markBtn.textContent = isDone ? '✓ Đã hoàn thành bài này' : 'Đánh dấu đã học';
  markBtn.classList.toggle('btn-primary', isDone);
  markBtn.classList.toggle('btn-outline', !isDone);
}

async function waitForKaTeX() {
  // Đợi script defer của KaTeX sẵn sàng tối đa 1.5s
  for (let i = 0; i < 30; i++) {
    if (typeof window.renderMathInElement === 'function') return;
    await new Promise((r) => setTimeout(r, 50));
  }
}

async function init() {
  renderLoading(articleEl, 6);
  try {
    const [lesson, progList] = await Promise.all([
      api.get('lessons', lessonId),
      api.list('progress', { filter: { userId: session.id, lessonId } })
    ]);

    document.title = `${lesson.title} — StatLens Learn`;
    titleEl.textContent = lesson.title;
    summaryEl.textContent = lesson.summary || '';
    practiceLink.href = `game.html?lesson=${lesson.id}`;

    progressRecord = progList[0] || null;
    if (!progressRecord) {
      progressRecord = await api.create('progress', {
        userId: session.id,
        lessonId: lesson.id,
        status: 'in_progress',
        updatedAt: new Date().toISOString()
      });
    }
    updateMarkButton();

    await waitForKaTeX();
    await mountLessonReader({
      lesson,
      articleEl,
      tocEl,
      modeButtons,
      toggleAllBtn,
      progressFillEl
    });

    footerNavEl.innerHTML = `
      <div>${lesson.id > 1 ? `<a class="btn btn-outline btn-sm" href="lesson.html?id=${lesson.id - 1}">← Bài ${lesson.id - 1}</a>` : ''}</div>
      <a class="btn btn-game btn-sm" href="game.html?lesson=${lesson.id}">🎲 Luyện tập Bài ${lesson.id}</a>
      <div>${lesson.id < 14 ? `<a class="btn btn-primary btn-sm" href="lesson.html?id=${lesson.id + 1}">Bài ${lesson.id + 1} →</a>` : ''}</div>
    `;
  } catch (err) {
    renderError(articleEl, { message: err.message, onRetry: init });
  }
}

markBtn.addEventListener('click', async () => {
  if (!progressRecord) return;
  const nextStatus = progressRecord.status === 'completed' ? 'in_progress' : 'completed';
  progressRecord = await api.update('progress', progressRecord.id, {
    status: nextStatus,
    updatedAt: new Date().toISOString()
  });
  updateMarkButton();
  toast(nextStatus === 'completed' ? 'Đã đánh dấu hoàn thành bài giảng!' : 'Đã chuyển trạng thái về đang học.', 'success');
});

init();
