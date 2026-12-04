// Khởi tạo chung cho mọi trang: Theme, Guard phân quyền, Layout và nút đổi Sáng/Tối
import { renderLayout } from './layout.js';
import { getSession } from './auth.js';
import { pageUrl } from './paths.js';

const THEME_KEY = 'statlens:theme';

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'light';
}

export function applyTheme(theme) {
  const val = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = val;
  localStorage.setItem(THEME_KEY, val);
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) btn.textContent = val === 'dark' ? '☀️' : '🌙';
}

export function toggleTheme() {
  applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

function checkRoleGuard() {
  const required = document.body.dataset.role || 'any';
  if (required === 'any' || required === 'guest') return true;

  // Cho phép khách chơi thử mini game khi có ?mode=demo
  const params = new URLSearchParams(window.location.search);
  if (document.body.dataset.page === 'student-game' && params.get('mode') === 'demo') {
    return true;
  }

  const session = getSession();
  if (!session) {
    const next = encodeURIComponent(window.location.pathname + window.location.search + window.location.hash);
    window.location.href = pageUrl(`auth/login.html?next=${next}`);
    return false;
  }

  if (required === 'auth') return true;

  const allowedRoles = required.split(',').map((s) => s.trim());
  if (!allowedRoles.includes(session.role)) {
    window.location.href = pageUrl('common/403.html');
    return false;
  }
  return true;
}

export function initApp() {
  applyTheme(getTheme());
  if (!checkRoleGuard()) return false;
  renderLayout();
  document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);
  return true;
}

// Tự động chạy khi module được import trong trang HTML
initApp();
