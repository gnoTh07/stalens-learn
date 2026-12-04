// Bảng điều khiển Sinh viên: KPI, biểu đồ chương yếu từ wrongQuestionIds, lịch sử 5 run gần nhất & bài nộp
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { renderLoading, renderError, escapeHtml, formatDateTime } from '../ui.js';
import { renderBarChartSvg } from '../modules/charts.js';

const root = document.getElementById('student-dash-root');
const greetingEl = document.getElementById('dash-greeting');
const session = getSession();

if (session) greetingEl.textContent = `Xin chào, ${session.name}`;

async function init() {
  renderLoading(root, 6);
  try {
    const [progress, runs, questions, submissions, exercises] = await Promise.all([
      api.list('progress', { filter: { userId: session.id } }),
      api.list('gameRuns', { filter: { userId: session.id }, sort: '-createdAt' }),
      api.list('quizQuestions'),
      api.list('submissions', { filter: { userId: session.id }, sort: '-createdAt' }),
      api.list('exercises')
    ]);
    const exMap = new Map(exercises.map((e) => [Number(e.id), e.title]));

    const completedCount = progress.filter((p) => p.status === 'completed').length;
    const bestScore = runs.length ? Math.max(...runs.map((r) => Number(r.score) || 0)) : 0;
    const totalCorrect = runs.reduce((s, r) => s + (Number(r.correctCount) || 0), 0);
    const totalQ = runs.reduce((s, r) => s + (Number(r.totalQuestions) || 0), 0);
    const accuracy = totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0;

    // Map wrongQuestionIds -> đếm số lần sai theo bài (chương yếu)
    const qMap = new Map(questions.map((q) => [q.id, q.lessonId]));
    const wrongByLesson = new Map();
    for (const r of runs) {
      for (const qid of r.wrongQuestionIds || []) {
        const lid = qMap.get(qid);
        if (lid) wrongByLesson.set(lid, (wrongByLesson.get(lid) || 0) + 1);
      }
    }
    const weakEntries = Array.from(wrongByLesson.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const weakChartHtml = weakEntries.length
      ? renderBarChartSvg({
          labels: weakEntries.map(([lid]) => `Bài ${lid}`),
          counts: weakEntries.map(([, c]) => c),
          height: 185,
          color: 'var(--color-danger)'
        })
      : '<p class="text-sm text-muted">Chưa ghi nhận câu sai nào. Hãy chơi Mini Game để hệ thống phân tích điểm yếu theo chương!</p>';

    const recentRunsHtml = runs.length
      ? `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>Thời gian</th><th>Phạm vi</th><th>Điểm</th><th>Đúng</th><th>Chuỗi</th></tr></thead>
          <tbody>
            ${runs.slice(0, 5).map((r) => `
              <tr>
                <td>${formatDateTime(r.createdAt)}</td>
                <td>${r.scope === 'all' ? 'Tổng hợp' : `Bài ${escapeHtml(r.scope)}`}</td>
                <td class="mono"><strong>${r.score}</strong></td>
                <td class="mono">${r.correctCount}/${r.totalQuestions}</td>
                <td class="mono">🔥 ${r.maxStreak || 0}</td>
              </tr>
            `).join('')}
          </tbody>
        </table></div>`
      : '<p class="text-sm text-muted">Bạn chưa chơi lượt nào. <a href="game.html">Bắt đầu ngay →</a></p>';

    const subStatusLabel = { pending: 'Đang chờ', passed: 'Đạt', failed: 'Chưa đạt' };
    const subStatusBadge = { pending: 'badge-warning', passed: 'badge-success', failed: 'badge-danger' };
    const recentSubsHtml = submissions.length
      ? `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>Bài tập</th><th>Trạng thái</th><th>Điểm</th><th>Nhận xét GV</th></tr></thead>
          <tbody>
            ${submissions.slice(0, 5).map((s) => `
              <tr>
                <td>${escapeHtml(exMap.get(Number(s.exerciseId)) || `Bài kiểm định #${s.exerciseId}`)}</td>
                <td><span class="badge ${subStatusBadge[s.status] || ''}">${subStatusLabel[s.status] || s.status}</span></td>
                <td class="mono">${s.score !== null && s.score !== undefined ? `${s.score}/10` : '—'}</td>
                <td class="text-xs">${escapeHtml(s.feedback || 'Chờ giảng viên nhận xét')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table></div>`
      : '<p class="text-sm text-muted">Chưa có bài nộp kiểm định nào. <a href="hypothesis-test.html">Làm bài tập →</a></p>';

    root.innerHTML = `
      <div class="grid grid-4">
        <article class="card kpi-card">
          <span class="kpi-label">Bài giảng hoàn thành</span>
          <span class="kpi-value">${completedCount}/14</span>
          <span class="kpi-sub">${Math.round((completedCount / 14) * 100)}% giáo trình</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Số lượt Mini Game</span>
          <span class="kpi-value">${runs.length}</span>
          <span class="kpi-sub">Xúc Xắc Tri Thức</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Điểm cao nhất</span>
          <span class="kpi-value">${bestScore}</span>
          <span class="kpi-sub">Kỷ lục cá nhân</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Độ chính xác</span>
          <span class="kpi-value">${accuracy}%</span>
          <span class="kpi-sub">${totalCorrect}/${totalQ} câu đúng</span>
        </article>
      </div>

      <div class="grid grid-2">
        <section class="card">
          <div class="row-between mb-2">
            <h2 class="card-title">Các bài cần ôn tập thêm (theo câu sai)</h2>
            ${weakEntries[0] ? `<a class="btn btn-outline btn-sm" href="lesson.html?id=${weakEntries[0][0]}">Ôn lại Bài ${weakEntries[0][0]} →</a>` : ''}
          </div>
          ${weakChartHtml}
        </section>

        <section class="card">
          <div class="row-between mb-2">
            <h2 class="card-title">5 lượt chơi gần nhất</h2>
            <a class="text-sm" href="leaderboard.html">Bảng xếp hạng →</a>
          </div>
          ${recentRunsHtml}
        </section>
      </div>

      <section class="card">
        <div class="row-between mb-4">
          <h2 class="card-title">🧪 Công cụ học tập &amp; Phòng thí nghiệm</h2>
          <span class="text-xs text-muted">Thực hành trực quan đi kèm 14 bài giảng</span>
        </div>
        <div class="grid grid-4">
          <a class="btn btn-outline" href="distribution-explorer.html">📈 Distribution Explorer</a>
          <a class="btn btn-outline" href="stats-calculator.html">🧮 Máy tính thống kê</a>
          <a class="btn btn-outline" href="hypothesis-test.html">⚖️ Kiểm định 5 bước</a>
          <a class="btn btn-outline" href="formula-reference.html">🃏 Công thức &amp; Bảng tra</a>
        </div>
      </section>

      <section class="card">
        <div class="row-between mb-2">
          <h2 class="card-title">Bài tập kiểm định đã nộp</h2>
          <a class="btn btn-outline btn-sm" href="hypothesis-test.html">Làm thêm bài kiểm định</a>
        </div>
        ${recentSubsHtml}
      </section>
    `;
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

init();
