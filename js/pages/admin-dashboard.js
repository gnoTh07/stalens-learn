// Bảng điều khiển Quản trị viên: đếm entity, biểu đồ lượt chơi theo ngày & phản hồi khách
import { api } from '../api.js';
import { renderBarChartSvg } from '../modules/charts.js';
import { renderLoading, renderError, escapeHtml, formatDate, toast } from '../ui.js';

const root = document.getElementById('admin-dash-root');

async function init() {
  renderLoading(root, 5);
  try {
    const [users, lessons, glossary, questions, runs, feedbacks] = await Promise.all([
      api.list('users'),
      api.list('lessons'),
      api.list('glossary'),
      api.list('quizQuestions'),
      api.list('gameRuns'),
      api.list('feedback', { sort: '-createdAt' })
    ]);

    // Gom số lượt chơi theo ngày (tối đa 10 ngày gần nhất)
    const byDate = new Map();
    for (const r of runs) {
      const day = String(r.createdAt || '').slice(5, 10) || 'Khác';
      byDate.set(day, (byDate.get(day) || 0) + 1);
    }
    const dateEntries = Array.from(byDate.entries()).sort((a, b) => a[0].localeCompare(b[0])).slice(-10);

    root.innerHTML = `
      <div class="grid grid-4">
        <article class="card kpi-card">
          <span class="kpi-label">Tài khoản</span>
          <span class="kpi-value">${users.length}</span>
          <span class="kpi-sub">${users.filter((u) => u.status === 'active').length} đang hoạt động</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Bài giảng / Từ điển</span>
          <span class="kpi-value">${lessons.length} / ${glossary.length}</span>
          <span class="kpi-sub">Smart Wiki 2 lớp</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Câu hỏi / Lượt chơi</span>
          <span class="kpi-value">${questions.length} / ${runs.length}</span>
          <span class="kpi-sub">Xúc Xắc Tri Thức</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Góp ý chưa duyệt</span>
          <span class="kpi-value">${feedbacks.filter((f) => f.status === 'new').length}</span>
          <span class="kpi-sub">Tổng ${feedbacks.length} góp ý</span>
        </article>
      </div>

      <div class="grid grid-2">
        <section class="card">
          <h2 class="card-title mb-2">Lượt chơi Mini Game theo ngày</h2>
          ${renderBarChartSvg({
            labels: dateEntries.map(([d]) => d),
            counts: dateEntries.map(([, c]) => c),
            height: 185,
            color: 'var(--accent-game)'
          })}
        </section>

        <section class="card">
          <h2 class="card-title mb-4">Góp ý chủ đề mới từ Khách</h2>
          ${feedbacks.length
            ? `<div class="stack">
                ${feedbacks.slice(0, 5).map((fb) => `
                  <article class="alert">
                    <div class="row-between mb-2">
                      <strong>${escapeHtml(fb.topic)}</strong>
                      ${fb.status === 'new'
                        ? `<button type="button" class="btn btn-outline btn-sm" data-mark-fb="${fb.id}">Đánh dấu đã xem</button>`
                        : '<span class="badge badge-success">Đã xem</span>'}
                    </div>
                    <p class="text-xs text-muted">${escapeHtml(fb.detail)} — <em>${escapeHtml(fb.name)} (${formatDate(fb.createdAt)})</em></p>
                  </article>
                `).join('')}
              </div>`
            : '<p class="text-sm text-muted">Chưa có góp ý nào.</p>'}
        </section>
      </div>
    `;

    root.querySelectorAll('[data-mark-fb]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await api.update('feedback', btn.dataset.markFb, { status: 'reviewed' });
        toast('Đã đánh dấu đã ghi nhận góp ý.', 'success');
        init();
      });
    });
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

init();
