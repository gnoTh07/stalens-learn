// Xử lý đăng ký tài khoản sinh viên mới
import { register } from '../auth.js';
import { pageUrl } from '../paths.js';
import { clearFormErrors, setFieldError, toast } from '../ui.js';

const form = document.getElementById('register-form');
const alertBox = document.getElementById('register-alert');
const btn = document.getElementById('btn-submit-register');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  alertBox.classList.add('hidden');

  const name = form.name.value.trim();
  const className = form.className.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;
  const confirm = form.confirmPassword.value;

  let valid = true;
  if (name.length < 2) {
    setFieldError(form.name, 'Họ và tên phải có ít nhất 2 ký tự.');
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError(form.email, 'Email không đúng định dạng.');
    valid = false;
  }
  if (password.length < 6) {
    setFieldError(form.password, 'Mật khẩu phải từ 6 ký tự trở lên.');
    valid = false;
  }
  if (confirm !== password) {
    setFieldError(form.confirmPassword, 'Mật khẩu nhập lại không khớp.');
    valid = false;
  }
  if (!valid) return;

  btn.disabled = true;
  btn.textContent = 'Đang tạo tài khoản...';
  try {
    await register({ name, email, password, className });
    toast('Đăng ký thành công! Đang chuyển tới bảng điều khiển...', 'success');
    window.location.href = pageUrl('student/dashboard.html');
  } catch (err) {
    alertBox.textContent = err.message;
    alertBox.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Tạo tài khoản';
  }
});
