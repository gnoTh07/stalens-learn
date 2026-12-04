// Bảng điều khiển Giảng viên: tổng quan lớp, học liệu, bài nộp chờ chấm & lối tắt nhanh
import { api } from '../api.js';
import { renderLoading, renderError, escapeHtml, formatDateTime } from '../ui.js';

const root = document.getElementById('teacher-dash-root');

async function init() {
  renderLoading(root, 5);
  try {
    const [users, lessons, questions, submissions, runs] = await Promise.all([
      api.list('users'),
      api.list('lessons'),
      api.list('quizQuestions'),
      api.list('submissions', { sort: '-createdAt' }),
      api.list('gameRuns', { sort: '-createdAt' })
    ]);

    const students = users.filter((u) => u.role === 'student' && u.status === 'active');
    const pendingSubs = submissions.filter((s) => s.status === 'pending');

    root.innerHTML = `
      <div class="grid grid-4">
        <article class="card kpi-card">
          <span class="kpi-label">Sinh viên đang học</span>
          <span class="kpi-value">${students.length}</span>
          <span class="kpi-sub">Lớp 65CNTT1 &amp; 65CNTT2</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Bài giảng / Câu hỏi</span>
          <span class="kpi-value">${lessons.length} / ${questions.length}</span>
          <span class="kpi-sub">2 chế độ + Smart Wiki</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Bài nộp chờ chấm</span>
          <span class="kpi-value">${pendingSubs.length}</span>
          <span class="kpi-sub"><a href="grading.html">Chấm ngay →</a></span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Tổng lượt Mini Game</span>
          <span class="kpi-value">${runs.length}</span>
          <span class="kpi-sub"><a href="class-analysis.html">Phân tích lớp →</a></span>
        </article>
      </div>

      <div class="grid grid-2">
        <section class="card">
          <div class="row-between mb-4">
            <h2 class="card-title">Bài nộp kiểm định chờ chấm</h2>
            <a class="text-sm" href="grading.html">Xem tất cả →</a>
          </div>
          ${pendingSubs.length
            ? `<div class="table-wrap"><table class="data-table">
                <thead><tr><th>Sinh viên</th><th>Bài #</th><th>Thống kê</th><th>Thời gian</th></tr></thead>
                <tbody>
                  ${pendingSubs.slice(0, 5).map((s) => `
                    <tr>
                      <td><strong>${escapeHtml(s.studentName)}</strong></td>
                      <td class="mono">#${s.exerciseId}</td>
                      <td class="mono">${s.computedStat}</td>
                      <td class="text-xs">${formatDateTime(s.createdAt)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table></div>`
            : '<p class="text-sm text-muted">Không còn bài nộp nào đang chờ chấm.</p>'}
        </section>

        <section class="card">
          <h2 class="card-title mb-4">Lối tắt biên soạn học liệu</h2>
          <div class="stack">
            <a class="btn btn-outline" href="lesson-editor.html">✏️ Biên tập nội dung 2 chế độ &amp; Liên hệ đời thường</a>
            <a class="btn btn-outline" href="glossary-manager.html">📖 Quản lý thuật ngữ Smart Wiki (40 mục)</a>
            <a class="btn btn-outline" href="quiz-bank.html">🎲 Quản lý Ngân hàng câu hỏi &amp; Chạy thử mô phỏng</a>
            <a class="btn btn-outline" href="dataset-builder.html">📊 Quản lý Bộ dữ liệu mẫu</a>
            <a class="btn btn-outline" href="exercise-build.html">🧪 Xây dựng Bài tập kiểm định 5 bước</a>
          </div>
        </section>
      </div>
    `;
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

init();
