// Xử lý đăng nhập & nút đăng nhập nhanh theo vai trò
import { login, homePageForRole } from '../auth.js';
import { pageUrl } from '../paths.js';
import { clearFormErrors, setFieldError, toast } from '../ui.js';

const form = document.getElementById('login-form');
const alertBox = document.getElementById('login-alert');
const emailInput = document.getElementById('email');
const passInput = document.getElementById('password');
const submitBtn = document.getElementById('btn-submit-login');

async function performLogin(email, password) {
  alertBox.classList.add('hidden');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Đang xác thực...';
  try {
    const user = await login(email, password);
    toast(`Xin chào ${user.name}!`, 'success');
    const next = new URLSearchParams(window.location.search).get('next');
    if (next && next.startsWith('/')) {
      window.location.href = next;
    } else {
      window.location.href = pageUrl(homePageForRole(user.role));
    }
  } catch (err) {
    alertBox.textContent = err.message;
    alertBox.classList.remove('hidden');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Đăng nhập';
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearFormErrors(form);
  let valid = true;
  const email = emailInput.value.trim();
  const password = passInput.value;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError(emailInput, 'Vui lòng nhập email hợp lệ.');
    valid = false;
  }
  if (!password || password.length < 6) {
    setFieldError(passInput, 'Mật khẩu phải có ít nhất 6 ký tự.');
    valid = false;
  }
  if (valid) performLogin(email, password);
});

document.querySelectorAll('[data-demo-email]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const email = btn.dataset.demoEmail;
    emailInput.value = email;
    passInput.value = '123456';
    performLogin(email, '123456');
  });
});
