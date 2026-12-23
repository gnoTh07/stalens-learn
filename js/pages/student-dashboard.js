// Bảng điều khiển Sinh viên: tập trung tiến độ bài giảng, nhiệm vụ bài tập GV giao và thông báo học tập
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { renderLoading, renderError, escapeHtml, formatDateTime, toast } from '../ui.js';

const root = document.getElementById('student-dash-root');
const greetingEl = document.getElementById('dash-greeting');
const session = getSession();

if (session) greetingEl.textContent = `Xin chào, ${session.name}`;

async function init() {
  renderLoading(root, 6);
  try {
    const [lessons, progress, exercises, submissions, notifications] = await Promise.all([
      api.list('lessons'),
      api.list('progress', { filter: { userId: session.id } }),
      api.list('exercises'),
      api.list('submissions', { filter: { userId: session.id }, sort: '-createdAt' }),
      api.list('notifications', { filter: { userId: session.id }, sort: '-createdAt' })
    ]);

    const sortedLessons = [...lessons].sort((a, b) => Number(a.id) - Number(b.id));
    const totalLessons = sortedLessons.length || 14;
    const progressMap = new Map(progress.map((p) => [Number(p.lessonId), p]));
    const completedCount = progress.filter((p) => p.status === 'completed').length;
    const progressPct = Math.round((completedCount / totalLessons) * 100);

    // Lọc danh sách bài tập đang mở do giảng viên giao
    const activeExercises = exercises.filter((e) => e.active !== false);
    const exMap = new Map(exercises.map((e) => [Number(e.id), e.title]));

    // Ghi nhận trạng thái bài nộp mới nhất theo từng exerciseId
    const latestSubByEx = new Map();
    for (const s of submissions) {
      const eid = Number(s.exerciseId);
      if (!latestSubByEx.has(eid)) latestSubByEx.set(eid, s);
    }

    const submittedExCount = activeExercises.filter((e) => latestSubByEx.has(Number(e.id))).length;
    const pendingTasks = activeExercises.filter((e) => {
      const sub = latestSubByEx.get(Number(e.id));
      return !sub || sub.status === 'failed';
    });

    // Tính điểm trung bình trên các bài tập đã được chấm điểm
    const gradedSubs = submissions.filter((s) => s.score !== null && s.score !== undefined && !Number.isNaN(Number(s.score)));
    const avgScore = gradedSubs.length
      ? (gradedSubs.reduce((sum, s) => sum + Number(s.score), 0) / gradedSubs.length).toFixed(1)
      : null;

    const unreadNotifs = notifications.filter((n) => !n.read);

    // Danh sách bài giảng đang học dở hoặc bài tiếp theo cần học
    const inProgressLessons = sortedLessons.filter((l) => progressMap.get(Number(l.id))?.status === 'in_progress');
    const notStartedLessons = sortedLessons.filter((l) => !progressMap.has(Number(l.id)) || progressMap.get(Number(l.id))?.status === 'not_started');
    const suggestedLessons = [...inProgressLessons, ...notStartedLessons].slice(0, 4);

    // Khối 1: Nhiệm vụ & Bài tập Giảng viên giao
    const tasksHtml = pendingTasks.length
      ? `<div class="stack">
          ${pendingTasks.slice(0, 5).map((ex) => {
            const sub = latestSubByEx.get(Number(ex.id));
            const statusBadge = sub?.status === 'failed'
              ? '<span class="badge badge-danger">Cần làm lại</span>'
              : '<span class="badge badge-warning">Chưa nộp</span>';
            return `
              <div class="alert row-between">
                <div>
                  <div class="row mb-2">
                    ${statusBadge}
                    <span class="badge">Bài ${escapeHtml(ex.lessonId || '11–12')}</span>
                  </div>
                  <strong>${escapeHtml(ex.title)}</strong>
                </div>
                <a class="btn btn-outline btn-sm" href="hypothesis-test.html">Làm bài →</a>
              </div>
            `;
          }).join('')}
        </div>`
      : '<div class="alert alert-success">🎉 Bạn đã hoàn thành tất cả bài tập kiểm định hiện được giảng viên giao!</div>';

    // Khối 2: Thông báo mới từ Giảng viên
    const notifsHtml = notifications.length
      ? `<div class="stack">
          ${notifications.slice(0, 5).map((n) => `
            <article class="alert ${n.read ? '' : 'alert-info'}">
              <div class="row-between mb-2">
                <strong>${n.read ? '' : '🔵 '}${escapeHtml(n.title)}</strong>
                ${n.read
                  ? '<span class="badge">Đã đọc</span>'
                  : `<button type="button" class="btn btn-outline btn-sm" data-mark-read="${n.id}">Đánh dấu đã đọc</button>`}
              </div>
              <p class="text-sm mb-2">${escapeHtml(n.body)}</p>
              <span class="text-xs text-muted">${formatDateTime(n.createdAt)}</span>
            </article>
          `).join('')}
        </div>`
      : '<p class="text-sm text-muted">Hiện chưa có thông báo mới nào từ giảng viên.</p>';

    // Khối 3: Gợi ý học tiếp trong lộ trình 14 bài giảng
    const suggestedLessonsHtml = suggestedLessons.length
      ? `<div class="grid grid-2">
          ${suggestedLessons.map((l) => {
            const st = progressMap.get(Number(l.id))?.status || 'not_started';
            const isInProg = st === 'in_progress';
            return `
              <article class="alert row-between">
                <div>
                  <div class="mb-2">
                    <span class="badge ${isInProg ? 'badge-warning' : 'badge-primary'}">${isInProg ? 'Đang học dở' : 'Gợi ý tiếp theo'}</span>
                  </div>
                  <strong>${escapeHtml(l.title)}</strong>
                  ${l.summary ? `<p class="text-xs text-muted mt-2">${escapeHtml(l.summary)}</p>` : ''}
                </div>
                <a class="btn btn-outline btn-sm" href="lesson.html?id=${l.id}">${isInProg ? 'Học tiếp →' : 'Mở bài →'}</a>
              </article>
            `;
          }).join('')}
        </div>`
      : '<div class="alert alert-success">🎓 Xuất sắc! Bạn đã hoàn thành toàn bộ 14 bài giảng Xác suất Thống kê.</div>';

    // Khối 4: Bài tập kiểm định đã nộp & nhận xét giảng viên
    const subStatusLabel = { pending: 'Đang chờ chấm', passed: 'Đạt', failed: 'Chưa đạt' };
    const subStatusBadge = { pending: 'badge-warning', passed: 'badge-success', failed: 'badge-danger' };
    const recentSubsHtml = submissions.length
      ? `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>Bài tập</th><th>Trạng thái</th><th>Điểm</th><th>Nhận xét của Giảng viên</th></tr></thead>
          <tbody>
            ${submissions.slice(0, 5).map((s) => `
              <tr>
                <td>${escapeHtml(exMap.get(Number(s.exerciseId)) || `Bài tập #${s.exerciseId}`)}</td>
                <td><span class="badge ${subStatusBadge[s.status] || ''}">${subStatusLabel[s.status] || s.status}</span></td>
                <td class="mono">${s.score !== null && s.score !== undefined ? `${s.score}/10` : '—'}</td>
                <td class="text-xs">${escapeHtml(s.feedback || 'Chờ giảng viên nhận xét')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table></div>`
      : '<p class="text-sm text-muted">Chưa có bài nộp nào. <a href="hypothesis-test.html">Bắt đầu làm bài tập →</a></p>';

    root.innerHTML = `
      <div class="grid grid-4">
        <article class="card kpi-card">
          <span class="kpi-label">Bài giảng hoàn thành</span>
          <span class="kpi-value">${completedCount}/${totalLessons}</span>
          <span class="kpi-sub">${progressPct}% giáo trình</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Bài tập đã nộp</span>
          <span class="kpi-value">${submittedExCount}/${activeExercises.length}</span>
          <span class="kpi-sub">${pendingTasks.length} bài cần hoàn thành</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Điểm TB bài tập</span>
          <span class="kpi-value">${avgScore !== null ? `${avgScore}/10` : '—'}</span>
          <span class="kpi-sub">${gradedSubs.length} bài đã chấm</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Thông báo mới</span>
          <span class="kpi-value">${unreadNotifs.length}</span>
          <span class="kpi-sub">Tổng ${notifications.length} thông báo</span>
        </article>
      </div>

      <div class="grid grid-2">
        <section class="card">
          <div class="row-between mb-4">
            <h2 class="card-title">📌 Nhiệm vụ &amp; Bài tập Giảng viên giao</h2>
            <a class="text-sm" href="hypothesis-test.html">Tất cả bài tập →</a>
          </div>
          ${tasksHtml}
        </section>

        <section class="card">
          <div class="row-between mb-4">
            <h2 class="card-title">🔔 Thông báo từ Giảng viên</h2>
            <a class="text-sm" href="../common/notifications.html">Xem tất cả →</a>
          </div>
          ${notifsHtml}
        </section>
      </div>

      <section class="card">
        <div class="row-between mb-2">
          <h2 class="card-title">📘 Tiến độ Lộ trình Bài giảng</h2>
          <span class="mono text-sm">${completedCount}/${totalLessons} bài (${progressPct}%)</span>
        </div>
        <div class="progress-track mb-4">
          <div class="progress-fill" id="dash-progress-fill"></div>
        </div>
        ${suggestedLessonsHtml}
      </section>

      <section class="card">
        <div class="row-between mb-2">
          <h2 class="card-title">Kết quả &amp; Nhận xét bài tập đã nộp</h2>
          <a class="text-sm" href="hypothesis-test.html">Mở trang Bài tập →</a>
        </div>
        ${recentSubsHtml}
      </section>
    `;

    const fillEl = root.querySelector('#dash-progress-fill');
    if (fillEl) fillEl.style.width = `${progressPct}%`;

    // Gắn sự kiện đánh dấu đã đọc thông báo ngay trên Bảng điều khiển
    root.querySelectorAll('[data-mark-read]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await api.update('notifications', btn.dataset.markRead, { read: true });
        toast('Đã đánh dấu thông báo đã đọc.', 'info');
        init();
      });
    });
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

init();
