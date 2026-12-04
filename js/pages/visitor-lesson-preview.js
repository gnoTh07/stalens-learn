// Trang đọc thử Bài 1 cho Khách — tái dùng hoàn toàn lesson-renderer và Smart Wiki
import { api } from '../api.js';
import { mountLessonReader } from '../modules/lesson-renderer.js';
import { renderLoading, renderError } from '../ui.js';

const titleEl = document.getElementById('lesson-title');
const summaryEl = document.getElementById('lesson-summary');
const articleEl = document.getElementById('lesson-article');
const tocEl = document.getElementById('lesson-toc-list');
const toggleAllBtn = document.getElementById('btn-toggle-all-reallife');
const progressFillEl = document.getElementById('reading-progress-fill');
const modeButtons = Array.from(document.querySelectorAll('.mode-btn'));

async function init() {
  renderLoading(articleEl, 6);
  try {
    const lesson = await api.get('lessons', 1);
    titleEl.textContent = lesson.title;
    summaryEl.textContent = lesson.summary || '';
    for (let i = 0; i < 30; i++) {
      if (typeof window.renderMathInElement === 'function') break;
      await new Promise((r) => setTimeout(r, 50));
    }
    await mountLessonReader({
      lesson,
      articleEl,
      tocEl,
      modeButtons,
      toggleAllBtn,
      progressFillEl
    });
  } catch (err) {
    renderError(articleEl, { message: err.message, onRetry: init });
  }
}

init();
