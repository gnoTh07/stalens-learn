// Quản lý người dùng của Admin (chặn tự vô hiệu hóa chính mình)
import { api } from '../api.js';
import { getSession, ROLE_LABELS } from '../auth.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, clearFormErrors, setFieldError, toast } from '../ui.js';

const root = document.getElementById('um-root');
const searchIn = document.getElementById('um-search');
const roleFilter = document.getElementById('um-role');
const modal = document.getElementById('um-modal');
const form = document.getElementById('um-form');
const session = getSession();

let users = [];

function openModal(u = null) {
  clearFormErrors(form);
  form.reset();
  form.editingId.value = u ? u.id : '';
  form.name.value = u?.name || '';
  form.email.value = u?.email || '';
  form.role.value = u?.role || 'student';
  form.className.value = u?.className || '65CNTT1';
  document.getElementById('um-modal-title').textContent = u ? `Sửa tài khoản: ${u.name}` : 'Thêm tài khoản mới';
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function renderTable() {
  const q = searchIn.value.trim().toLowerCase();
  const rf = roleFilter.value;
  const list = users.filter((u) => {
    if (rf !== 'all' && u.role !== rf) return false;
    if (q && !`${u.name} ${u.email} ${u.studentCode || ''}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (list.length === 0) {
    renderEmpty(root, { title: 'Không tìm thấy tài khoản nào', message: 'Thử từ khóa khác hoặc tạo tài khoản mới.' });
    return;
  }

  root.innerHTML = `
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Họ tên</th><th>Email</th><th>Vai trò</th><th>Lớp / Đơn vị</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
      <tbody>
        ${list.map((u) => {
          const isSelf = Number(u.id) === Number(session.id);
          return `
            <tr>
              <td><strong>${escapeHtml(u.name)}</strong> ${isSelf ? '<span class="badge badge-primary">Bạn</span>' : ''}</td>
              <td class="mono text-xs">${escapeHtml(u.email)}</td>
              <td><span class="badge">${escapeHtml(ROLE_LABELS[u.role] || u.role)}</span></td>
              <td>${escapeHtml(u.className || '—')}</td>
              <td><span class="badge ${u.status === 'disabled' ? 'badge-danger' : 'badge-success'}">${u.status === 'disabled' ? 'Vô hiệu hóa' : 'Hoạt động'}</span></td>
              <td>
                <div class="row">
                  <button type="button" class="btn btn-outline btn-sm" data-edit="${u.id}">Sửa</button>
                  <button type="button" class="btn btn-secondary btn-sm" data-toggle="${u.id}" ${isSelf ? 'disabled title="Không thể tự vô hiệu hóa chính mình"' : ''}>
                    ${u.status === 'disabled' ? 'Kích hoạt' : 'Vô hiệu hóa'}
                  </button>
                </div>
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table></div>
  `;

  root.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => openModal(users.find((u) => String(u.id) === b.dataset.edit)));
  });
  root.querySelectorAll('[data-toggle]').forEach((b) => {
    b.addEventListener('click', async () => {
      const u = users.find((x) => String(x.id) === b.dataset.toggle);
      if (Number(u.id) === Number(session.id)) return;
      const next = u.status === 'disabled' ? 'active' : 'disabled';
      await api.update('users', u.id, { status: next });
      toast(`Đã chuyển ${u.name} sang ${next}.`, 'info');
      load();
    });
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  const name = form.name.value.trim();
  const email = form.email.value.trim().toLowerCase();
  let ok = true;
  if (name.length < 2) { setFieldError(form.name, 'Họ tên tối thiểu 2 ký tự.'); ok = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError(form.email, 'Email không hợp lệ.'); ok = false; }
  if (!ok) return;

  const editingId = form.editingId.value;
  if (editingId) {
    const patch = { name, email, role: form.role.value, className: form.className.value.trim() };
    if (form.password.value.length >= 6) patch.password = form.password.value;
    await api.update('users', editingId, patch);
    toast('Đã cập nhật tài khoản!', 'success');
  } else {
    if (users.some((u) => u.email.toLowerCase() === email)) {
      setFieldError(form.email, 'Email đã tồn tại.');
      return;
    }
    await api.create('users', {
      name,
      email,
      password: form.password.value || '123456',
      role: form.role.value,
      className: form.className.value.trim() || '65CNTT1',
      studentCode: `U${String(Date.now()).slice(-5)}`,
      status: 'active',
      createdAt: new Date().toISOString()
    });
    toast('Đã tạo tài khoản mới!', 'success');
  }
  closeModal();
  load();
});

document.getElementById('btn-add-user').addEventListener('click', () => openModal(null));
document.getElementById('um-close').addEventListener('click', closeModal);
document.getElementById('um-cancel').addEventListener('click', closeModal);
searchIn.addEventListener('input', renderTable);
roleFilter.addEventListener('change', renderTable);

async function load() {
  renderLoading(root, 4);
  try {
    users = await api.list('users');
    renderTable();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: load });
  }
}

load();
