// Trang góp ý chủ đề XSTK của Khách (Create + Read entity feedback)
import { api } from '../api.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, formatDate, clearFormErrors, setFieldError, toast } from '../ui.js';

const form = document.getElementById('feedback-form');
const listEl = document.getElementById('feedback-list');

async function loadFeedback() {
  renderLoading(listEl, 3);
  try {
    const items = await api.list('feedback', { sort: '-createdAt' });
    if (items.length === 0) {
      renderEmpty(listEl, { title: 'Chưa có góp ý nào', message: 'Hãy là người đầu tiên đề xuất chủ đề mới!' });
      return;
    }
    listEl.innerHTML = items.map((fb) => `
      <article class="alert">
        <div class="row-between mb-2">
          <strong>${escapeHtml(fb.topic)}</strong>
          <span class="badge ${fb.status === 'reviewed' ? 'badge-success' : 'badge-info'}">${fb.status === 'reviewed' ? 'Đã ghi nhận' : 'Mới'}</span>
        </div>
        <p class="text-sm mb-2">${escapeHtml(fb.detail)}</p>
        <span class="text-xs text-muted">Bởi ${escapeHtml(fb.name)} · ${formatDate(fb.createdAt)}</span>
      </article>
    `).join('');
  } catch (err) {
    renderError(listEl, { message: err.message, onRetry: loadFeedback });
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const topic = form.topic.value.trim();
  const detail = form.detail.value.trim();

  let ok = true;
  if (name.length < 2) { setFieldError(form.name, 'Vui lòng nhập tên (tối thiểu 2 ký tự).'); ok = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError(form.email, 'Email không hợp lệ.'); ok = false; }
  if (topic.length < 5) { setFieldError(form.topic, 'Chủ đề cần ít nhất 5 ký tự.'); ok = false; }
  if (detail.length < 10) { setFieldError(form.detail, 'Mô tả chi tiết cần ít nhất 10 ký tự.'); ok = false; }
  if (!ok) return;

  await api.create('feedback', {
    name,
    email,
    topic,
    detail,
    status: 'new',
    createdAt: new Date().toISOString()
  });
  form.reset();
  toast('Cảm ơn bạn đã gửi góp ý!', 'success');
  loadFeedback();
});

loadFeedback();
