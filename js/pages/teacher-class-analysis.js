// Phân tích năng lực lớp của Giảng viên: tiến độ theo bài, top 10 câu sai nhiều nhất, tỷ lệ dùng trợ giúp
import { api } from '../api.js';
import { renderBarChartSvg } from '../modules/charts.js';
import { renderLoading, renderError, escapeHtml } from '../ui.js';

const root = document.getElementById('analysis-root');

async function init() {
  renderLoading(root, 5);
  try {
    const [runs, progress, questions, users] = await Promise.all([
      api.list('gameRuns'),
      api.list('progress'),
      api.list('quizQuestions'),
      api.list('users')
    ]);

    const students = users.filter((u) => u.role === 'student' && u.status === 'active');
    const qMap = new Map(questions.map((q) => [q.id, q]));

    // 1. Tỷ lệ dùng trợ giúp & điểm trung bình theo lớp
    let simTotal = 0;
    let bayesTotal = 0;
    const classScores = new Map();
    const wrongCounts = new Map();

    for (const r of runs) {
      simTotal += r.helpersUsed?.simulation || 0;
      bayesTotal += r.helpersUsed?.bayes || 0;
      const cls = r.className || '65CNTT1';
      if (!classScores.has(cls)) classScores.set(cls, []);
      classScores.get(cls).push(Number(r.score) || 0);
      for (const qid of r.wrongQuestionIds || []) {
        wrongCounts.set(qid, (wrongCounts.get(qid) || 0) + 1);
      }
    }

    const avgByClass = Array.from(classScores.entries()).map(([cls, arr]) => ({
      cls,
      avg: Math.round(arr.reduce((a, b) => a + b, 0) / arr.length),
      runs: arr.length
    }));

    // 2. Top 10 câu sai nhiều nhất
    const topWrong = Array.from(wrongCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([qid, count]) => ({ qid, count, q: qMap.get(qid) }));

    // 3. Số SV hoàn thành theo bài (1..14)
    const doneByLesson = Array.from({ length: 14 }, (_, i) => {
      const lid = i + 1;
      return progress.filter((p) => Number(p.lessonId) === lid && p.status === 'completed').length;
    });

    root.innerHTML = `
      <div class="grid grid-4">
        <article class="card kpi-card">
          <span class="kpi-label">Tổng lượt Mini Game</span>
          <span class="kpi-value">${runs.length}</span>
          <span class="kpi-sub">${students.length} sinh viên hoạt động</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">TB lượt Mô phỏng / run</span>
          <span class="kpi-value">${runs.length ? (simTotal / runs.length).toFixed(2) : '0'}</span>
          <span class="kpi-sub">Tổng ${simTotal} lần mô phỏng</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">TB lượt Bayes / run</span>
          <span class="kpi-value">${runs.length ? (bayesTotal / runs.length).toFixed(2) : '0'}</span>
          <span class="kpi-sub">Tổng ${bayesTotal} lần gợi ý Bayes</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Điểm TB theo lớp</span>
          <span class="kpi-value">${avgByClass.map((c) => `${c.cls}: ${c.avg}`).join(' | ') || '—'}</span>
          <span class="kpi-sub">Tính trên tất cả lượt chơi</span>
        </article>
      </div>

      <section class="card">
        <h2 class="card-title mb-2">Số sinh viên đã hoàn thành theo từng bài (Bài 1 → Bài 14)</h2>
        ${renderBarChartSvg({
          labels: Array.from({ length: 14 }, (_, i) => `B${i + 1}`),
          counts: doneByLesson,
          height: 185,
          color: 'var(--accent-primary)'
        })}
      </section>

      <section class="card">
        <h2 class="card-title mb-4">Top 10 câu hỏi sinh viên sai nhiều nhất</h2>
        ${topWrong.length
          ? `<div class="table-wrap"><table class="data-table">
              <thead><tr><th>Mã câu</th><th>Bài / Mục</th><th>Đề bài</th><th>Số lần sai</th></tr></thead>
              <tbody>
                ${topWrong.map((item) => `
                  <tr>
                    <td class="mono text-xs">${escapeHtml(item.qid)}</td>
                    <td>${item.q ? `Bài ${item.q.lessonId} (${escapeHtml(item.q.sectionKey)})` : '—'}</td>
                    <td class="text-xs">${escapeHtml(item.q?.stem?.slice(0, 110) || item.qid)}</td>
                    <td class="mono"><span class="badge badge-danger">${item.count} lần</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table></div>`
          : '<p class="text-sm text-muted">Chưa có dữ liệu câu sai.</p>'}
      </section>
    `;
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

init();
