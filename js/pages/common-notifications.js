// Trang thông báo: liệt kê và đánh dấu đã đọc
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, formatDateTime, toast } from '../ui.js';

const root = document.getElementById('notifications-root');
const session = getSession();
let items = [];

async function loadNotifications() {
  renderLoading(root, 3);
  try {
    items = await api.list('notifications', { filter: { userId: session.id }, sort: '-createdAt' });
    if (items.length === 0) {
      renderEmpty(root, {
        title: 'Chưa có thông báo mới',
        message: 'Mọi hoạt động chấm bài và cập nhật hệ thống sẽ xuất hiện tại đây.'
      });
      return;
    }
    root.innerHTML = items.map((n) => `
      <article class="card row-between">
        <div>
          <div class="row mb-2">
            <strong>${escapeHtml(n.title)}</strong>
            ${n.read ? '<span class="badge">Đã đọc</span>' : '<span class="badge badge-primary">Mới</span>'}
          </div>
          <p class="text-sm text-muted">${escapeHtml(n.body)}</p>
          <span class="text-xs text-muted">${formatDateTime(n.createdAt)}</span>
        </div>
        ${!n.read ? `<button type="button" class="btn btn-outline btn-sm" data-read-id="${n.id}">Đánh dấu đã đọc</button>` : ''}
      </article>
    `).join('');

    root.querySelectorAll('[data-read-id]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await api.update('notifications', btn.dataset.readId, { read: true });
        toast('Đã đánh dấu đã đọc.', 'success');
        loadNotifications();
      });
    });
  } catch (err) {
    renderError(root, { message: err.message, onRetry: loadNotifications });
  }
}

document.getElementById('btn-mark-all').addEventListener('click', async () => {
  const unread = items.filter((n) => !n.read);
  if (unread.length === 0) {
    toast('Tất cả thông báo đã được đọc.', 'info');
    return;
  }
  await Promise.all(unread.map((n) => api.update('notifications', n.id, { read: true })));
  toast(`Đã đánh dấu ${unread.length} thông báo đã đọc.`, 'success');
  loadNotifications();
});

loadNotifications();
