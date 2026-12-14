// Render header, thanh điều hướng theo vai trò (có nhóm dropdown chống tràn), menu mobile và footer dùng chung
import { pageUrl, rootUrl } from './paths.js';
import { getSession, ROLE_LABELS, logout, homePageForRole } from './auth.js';
import { escapeHtml } from './ui.js';

const NAV_BY_ROLE = {
  guest: [
    { key: 'index', label: 'Trang chủ', href: 'index.html' },
    { key: 'visitor-lesson-preview', label: 'Đọc thử Bài 1', href: 'visitor/lesson-preview.html' },
    { key: 'visitor-distribution-preview', label: 'Biểu đồ mẫu', href: 'visitor/distribution-preview.html' },
    { key: 'student-game', label: 'Chơi thử Game', href: 'student/game.html?mode=demo' },
    { key: 'visitor-topic-feedback', label: 'Góp ý chủ đề', href: 'visitor/topic-feedback.html' }
  ],
  student: [
    { key: 'student-dashboard', label: 'Bảng điều khiển', href: 'student/dashboard.html' },
    { key: 'student-lessons', label: 'Bài giảng', href: 'student/lessons.html' },
    { key: 'student-glossary', label: 'Từ điển', href: 'student/glossary.html' },
    { key: 'student-game', label: 'Mini Game', href: 'student/game.html' },
    { key: 'student-leaderboard', label: 'Xếp hạng', href: 'student/leaderboard.html' },
    {
      group: '🧪 Công cụ',
      items: [
        { key: 'student-distribution-explorer', label: 'Phân phối', href: 'student/distribution-explorer.html' },
        { key: 'student-stats-calculator', label: 'Máy tính TK', href: 'student/stats-calculator.html' },
        { key: 'student-hypothesis-test', label: 'Kiểm định 5 bước', href: 'student/hypothesis-test.html' },
        { key: 'student-formula-reference', label: 'Công thức & Bảng tra', href: 'student/formula-reference.html' }
      ]
    }
  ],
  teacher: [
    { key: 'teacher-dashboard', label: 'Tổng quan GV', href: 'teacher/dashboard.html' },
    { key: 'teacher-grading', label: 'Chấm bài', href: 'teacher/grading.html' },
    { key: 'teacher-class-analysis', label: 'Phân tích lớp', href: 'teacher/class-analysis.html' },
    {
      group: '📚 Học liệu',
      items: [
        { key: 'teacher-lesson-editor', label: 'Sửa bài giảng', href: 'teacher/lesson-editor.html' },
        { key: 'teacher-glossary-manager', label: 'Từ điển', href: 'teacher/glossary-manager.html' },
        { key: 'teacher-quiz-bank', label: 'Ngân hàng câu hỏi', href: 'teacher/quiz-bank.html' },
        { key: 'teacher-dataset-builder', label: 'Bộ dữ liệu', href: 'teacher/dataset-builder.html' },
        { key: 'teacher-exercise-build', label: 'Bài tập kiểm định', href: 'teacher/exercise-build.html' }
      ]
    }
  ],
  admin: [
    { key: 'admin-dashboard', label: 'Tổng quan Admin', href: 'admin/dashboard.html' },
    { key: 'admin-user-management', label: 'Người dùng', href: 'admin/user-management.html' },
    { key: 'admin-distribution-config', label: 'Cấu hình phân phối', href: 'admin/distribution-config.html' },
    { key: 'admin-game-config', label: 'Cấu hình Game', href: 'admin/game-config.html' }
  ]
};

function isItemActive(activePage, key) {
  return activePage === key || (activePage === 'student-lesson' && key === 'student-lessons');
}

export function renderLayout() {
  const session = getSession();
  const role = session?.role || 'guest';
  const activePage = document.body.dataset.page || '';
  const navItems = NAV_BY_ROLE[role] || NAV_BY_ROLE.guest;

  const header = document.getElementById('site-header');
  if (header) {
    const desktopLinksHtml = navItems
      .map((entry) => {
        if (entry.group && Array.isArray(entry.items)) {
          const anyActive = entry.items.some((sub) => isItemActive(activePage, sub.key));
          const subLinks = entry.items
            .map((sub) => {
              const cur = isItemActive(activePage, sub.key);
              return `<a class="nav-link${cur ? ' active' : ''}" href="${pageUrl(sub.href)}"${cur ? ' aria-current="page"' : ''}>${escapeHtml(sub.label)}</a>`;
            })
            .join('');
          return `
            <details class="nav-dropdown">
              <summary class="nav-link${anyActive ? ' active' : ''}">${escapeHtml(entry.group)} ▾</summary>
              <div class="nav-dropdown-menu" role="menu">${subLinks}</div>
            </details>
          `;
        }
        const cur = isItemActive(activePage, entry.key);
        return `<a class="nav-link${cur ? ' active' : ''}" href="${pageUrl(entry.href)}"${cur ? ' aria-current="page"' : ''}>${escapeHtml(entry.label)}</a>`;
      })
      .join('');

    // Menu mobile hiển thị phẳng toàn bộ liên kết để dễ chạm
    const flatItems = navItems.flatMap((e) => (e.group ? e.items : [e]));
    const mobileLinksHtml = flatItems
      .map((item) => {
        const cur = isItemActive(activePage, item.key);
        return `<a class="nav-link${cur ? ' active' : ''}" href="${pageUrl(item.href)}"${cur ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</a>`;
      })
      .join('');

    const currentTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const userControlsHtml = session
      ? `
        <a class="btn btn-ghost btn-icon" href="${pageUrl('common/notifications.html')}" title="Thông báo" aria-label="Thông báo">🔔</a>
        <a class="btn btn-ghost btn-icon" href="${pageUrl('common/settings.html')}" title="Cài đặt" aria-label="Cài đặt">⚙️</a>
        <a class="user-pill" href="${pageUrl('common/profile.html')}" title="${escapeHtml(session.name)} (${escapeHtml(ROLE_LABELS[role])}) — Hồ sơ cá nhân">
          <span class="role-dot ${escapeHtml(role)}" aria-hidden="true"></span>
          <span class="user-name">${escapeHtml(session.name)}</span>
          <span class="text-muted user-role">(${escapeHtml(ROLE_LABELS[role])})</span>
        </a>
        <button type="button" class="btn btn-outline btn-sm" id="btn-logout">Đăng xuất</button>
      `
      : `
        <a class="btn btn-ghost btn-sm" href="${pageUrl('auth/login.html')}">Đăng nhập</a>
        <a class="btn btn-primary btn-sm" href="${pageUrl('auth/register.html')}">Đăng ký</a>
      `;

    header.className = 'site-header';
    header.innerHTML = `
      <a class="skip-link" href="#main-content">Chuyển tới nội dung chính</a>
      <div class="container header-inner">
        <a class="brand" href="${pageUrl(homePageForRole(role))}">
          <span class="brand-mark" aria-hidden="true">SL</span>
          <span>StatLens Learn</span>
        </a>
        <nav class="site-nav" aria-label="Điều hướng chính">
          ${desktopLinksHtml}
        </nav>
        <div class="header-controls">
          <button type="button" class="btn btn-ghost btn-icon" id="btn-theme-toggle" title="Đổi giao diện Sáng/Tối" aria-label="Đổi giao diện Sáng/Tối">
            ${currentTheme === 'dark' ? '☀️' : '🌙'}
          </button>
          ${userControlsHtml}
          <button type="button" class="btn btn-outline btn-icon mobile-menu-btn" id="btn-mobile-menu" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Mở menu điều hướng">☰</button>
        </div>
      </div>
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <nav class="mobile-nav-list" aria-label="Điều hướng di động">
          ${mobileLinksHtml}
          <hr>
          ${session
            ? `<a class="nav-link" href="${pageUrl('common/profile.html')}">Hồ sơ cá nhân</a>
               <a class="nav-link" href="${pageUrl('common/settings.html')}">Cài đặt</a>
               <a class="nav-link" href="${pageUrl('common/notifications.html')}">Thông báo</a>`
            : `<a class="nav-link" href="${pageUrl('auth/login.html')}">Đăng nhập</a>
               <a class="nav-link" href="${pageUrl('auth/register.html')}">Đăng ký</a>`}
        </nav>
      </div>
    `;

    // Đóng dropdown khi bấm ra ngoài hoặc nhấn phím Esc
    const closeAllDropdowns = () => {
      header.querySelectorAll('details.nav-dropdown[open]').forEach((d) => { d.open = false; });
    };
    document.addEventListener('click', (e) => {
      if (!e.target.closest('details.nav-dropdown')) closeAllDropdowns();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllDropdowns();
    });

    // Gắn sự kiện menu mobile
    const menuBtn = header.querySelector('#btn-mobile-menu');
    const drawer = header.querySelector('#mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        drawer.setAttribute('aria-hidden', String(!isOpen));
      });
    }

    // Gắn sự kiện đăng xuất
    header.querySelector('#btn-logout')?.addEventListener('click', () => {
      logout();
      window.location.href = rootUrl('index.html');
    });
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container footer-inner">
        <div>
          <strong>StatLens Learn</strong> — BTL-25 CSE122 · Hệ thống học tập Xác suất Thống kê gắn với đời sống
        </div>
        <div class="footer-links">
          <a href="${rootUrl('index.html')}">Trang chủ</a>
          <a href="${pageUrl('visitor/lesson-preview.html')}">Bài giảng mẫu</a>
          <a href="${pageUrl('visitor/topic-feedback.html')}">Góp ý</a>
          <a href="${pageUrl('common/settings.html')}">Cài đặt</a>
        </div>
      </div>
    `;
  }
}
