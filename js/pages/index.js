// Trang chủ index.html: tải 4 cụm chương từ db.json / LocalStorage
import { api } from '../api.js';
import { renderLoading, renderError, escapeHtml } from '../ui.js';
import { pageUrl } from '../paths.js';
import { getSession } from '../auth.js';

const container = document.getElementById('home-chapters');

async function loadChapters() {
  renderLoading(container, 3);
  try {
    const chapters = await api.list('chapters');
    const session = getSession();
    const targetLessonHref = session?.role === 'student'
      ? pageUrl('student/lessons.html')
      : pageUrl('visitor/lesson-preview.html');

    container.innerHTML = chapters.map((ch) => `
      <article class="card">
        <span class="badge badge-primary mb-2">Bài ${ch.lessonIds[0]} – ${ch.lessonIds[ch.lessonIds.length - 1]}</span>
        <h3 class="card-title mb-2">${escapeHtml(ch.title)}</h3>
        <p class="text-sm text-muted mb-4">${escapeHtml(ch.description)}</p>
        <a class="btn btn-outline btn-sm" href="${targetLessonHref}">Khám phá →</a>
      </article>
    `).join('');
  } catch (err) {
    renderError(container, {
      message: err.message,
      onRetry: loadChapters
    });
  }
}

loadChapters();
