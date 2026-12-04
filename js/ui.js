// Các helper UI dùng chung: Loading, Empty, Error, Toast, Modal, Validation

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderLoading(container, lines = 4) {
  if (!container) return;
  const rows = Array.from({ length: lines }, (_, i) => {
    const cls = i % 3 === 0 ? 'short' : i % 3 === 1 ? 'mid' : '';
    return `<div class="skeleton-line ${cls}"></div>`;
  }).join('');
  container.innerHTML = `
    <div class="card skeleton-stack" role="status" aria-live="polite" aria-label="Đang tải dữ liệu">
      ${rows}
    </div>
  `;
}

export function renderEmpty(container, { title = 'Chưa có dữ liệu', message = 'Hiện chưa có mục nào phù hợp.', actionText = '', actionHref = '', onAction = null } = {}) {
  if (!container) return;
  const btnId = onAction ? `empty-act-${Date.now()}` : '';
  const actionHtml = actionHref
    ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(actionHref)}">${escapeHtml(actionText)}</a>`
    : onAction
      ? `<button type="button" class="btn btn-primary btn-sm" id="${btnId}">${escapeHtml(actionText)}</button>`
      : '';
  container.innerHTML = `
    <div class="state-box" role="status">
      <div class="state-icon" aria-hidden="true">📭</div>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(message)}</p>
      ${actionHtml}
    </div>
  `;
  if (onAction && btnId) {
    container.querySelector(`#${btnId}`)?.addEventListener('click', onAction);
  }
}

export function renderError(container, { title = 'Không thể tải dữ liệu', message = 'Đã xảy ra lỗi khi kết nối dữ liệu.', onRetry = null } = {}) {
  if (!container) return;
  const retryId = onRetry ? `retry-${Date.now()}` : '';
  container.innerHTML = `
    <div class="state-box" role="alert">
      <div class="state-icon" aria-hidden="true">⚠️</div>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(message)}</p>
      ${onRetry ? `<button type="button" class="btn btn-outline btn-sm" id="${retryId}">Thử lại</button>` : ''}
    </div>
  `;
  if (onRetry && retryId) {
    container.querySelector(`#${retryId}`)?.addEventListener('click', onRetry);
  }
}

function getToastContainer() {
  let el = document.querySelector('.toast-container');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast-container';
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  return el;
}

export function toast(message, type = 'info', duration = 3200) {
  const wrap = getToastContainer();
  const item = document.createElement('div');
  item.className = `toast ${type}`;
  item.innerHTML = `
    <span>${escapeHtml(message)}</span>
    <button type="button" class="btn btn-ghost btn-sm" aria-label="Đóng thông báo">×</button>
  `;
  const close = () => item.remove();
  item.querySelector('button')?.addEventListener('click', close);
  wrap.appendChild(item);
  if (duration > 0) setTimeout(close, duration);
}

export function confirmDialog({ title = 'Xác nhận', message = 'Bạn có chắc muốn thực hiện thao tác này?', confirmText = 'Đồng ý', cancelText = 'Hủy', danger = false } = {}) {
  return new Promise((resolve) => {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
        <div class="modal-header">
          <h3 id="dlg-title" class="card-title">${escapeHtml(title)}</h3>
          <button type="button" class="btn btn-ghost btn-sm" data-close aria-label="Đóng">×</button>
        </div>
        <p class="text-sm">${escapeHtml(message)}</p>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-close>${escapeHtml(cancelText)}</button>
          <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-ok>${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;

    const finish = (val) => {
      document.removeEventListener('keydown', onKey);
      backdrop.remove();
      resolve(val);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') finish(false);
    };
    document.addEventListener('keydown', onKey);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.closest('[data-close]')) finish(false);
      if (e.target.closest('[data-ok]')) finish(true);
    });
    document.body.appendChild(backdrop);
    backdrop.querySelector('[data-ok]')?.focus();
  });
}

// Form validation helpers
export function clearFormErrors(form) {
  form.querySelectorAll('.is-invalid').forEach((el) => {
    el.classList.remove('is-invalid');
    el.removeAttribute('aria-invalid');
  });
  form.querySelectorAll('.field-error').forEach((el) => {
    el.textContent = '';
  });
}

export function setFieldError(input, message) {
  if (!input) return;
  input.classList.add('is-invalid');
  input.setAttribute('aria-invalid', 'true');
  const errId = input.getAttribute('aria-describedby');
  const errEl = errId ? document.getElementById(errId) : input.parentElement?.querySelector('.field-error');
  if (errEl) errEl.textContent = message;
}

export function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}
