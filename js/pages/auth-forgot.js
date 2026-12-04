// Khôi phục mật khẩu mô phỏng: cập nhật trực tiếp bản ghi user trong mock API / LocalStorage
import { api } from '../api.js';
import { clearFormErrors, setFieldError } from '../ui.js';

const form = document.getElementById('forgot-form');
const statusBox = document.getElementById('forgot-status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  statusBox.className = 'alert hidden';

  const email = form.email.value.trim().toLowerCase();
  const newPassword = form.newPassword.value;
  let valid = true;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError(form.email, 'Vui lòng nhập email hợp lệ.');
    valid = false;
  }
  if (newPassword.length < 6) {
    setFieldError(form.newPassword, 'Mật khẩu mới cần ít nhất 6 ký tự.');
    valid = false;
  }
  if (!valid) return;

  try {
    const users = await api.list('users');
    const target = users.find((u) => u.email.toLowerCase() === email);
    if (!target) {
      statusBox.className = 'alert alert-danger';
      statusBox.textContent = 'Không tìm thấy tài khoản với email này.';
      return;
    }
    await api.update('users', target.id, { password: newPassword });
    statusBox.className = 'alert alert-success';
    statusBox.textContent = 'Đã cập nhật mật khẩu mới thành công! Bạn có thể quay lại đăng nhập.';
    form.reset();
  } catch (err) {
    statusBox.className = 'alert alert-danger';
    statusBox.textContent = err.message;
  }
});
