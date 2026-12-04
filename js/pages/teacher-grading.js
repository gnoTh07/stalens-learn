// Trang chấm bài của Giảng viên: cập nhật submissions (Đạt/Chưa đạt + điểm + nhận xét) và tạo notification cho SV
import { api } from '../api.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, formatDateTime, toast } from '../ui.js';

const root = document.getElementById('grading-root');
const filterSel = document.getElementById('gr-filter');

let submissions = [];
let exMap = new Map();

function renderList() {
  const st = filterSel.value;
  const list = st === 'all' ? submissions : submissions.filter((s) => s.status === st);

  if (list.length === 0) {
    renderEmpty(root, { title: 'Không có bài nộp nào', message: 'Chưa có bài nộp ở trạng thái này.' });
    return;
  }

  const badges = { pending: 'badge-warning', passed: 'badge-success', failed: 'badge-danger' };
  const labels = { pending: 'Đang chờ', passed: 'Đạt', failed: 'Chưa đạt' };

  root.innerHTML = list.map((s) => `
    <article class="card">
      <div class="row-between mb-2">
        <div>
          <strong>${escapeHtml(s.studentName)}</strong> · <span class="text-sm text-muted">${escapeHtml(exMap.get(s.exerciseId) || `Bài #${s.exerciseId}`)}</span>
        </div>
        <span class="badge ${badges[s.status] || ''}">${labels[s.status] || s.status}</span>
      </div>
      <p class="text-sm mb-2">
        Thống kê SV tính: <strong class="mono">${s.computedStat}</strong> · p-value máy: <span class="mono">${s.pValue}</span> ·
        Quyết định: <strong>${s.decision === 'reject_h0' ? 'Bác bỏ H₀' : 'Không bác bỏ H₀'}</strong>
        ${s.autoScore !== undefined ? ` · <span class="badge badge-info mono">Điểm tự chấm: ${s.autoScore}/10</span>` : ''}
      </p>
      ${Array.isArray(s.stepResults) && s.stepResults.length ? `
        <p class="text-xs text-muted mb-2 mono">
          Kết quả 5 bước: ${s.stepResults.map((r) => `B${r.step}: ${r.correct ? '✓' : '✗'}`).join(' | ')}
        </p>
      ` : ''}
      <p class="alert text-sm mb-4"><strong>Suy luận của SV:</strong> ${escapeHtml(s.explanation)}</p>
      <form class="form-row" data-grade-form="${s.id}">
        <div class="form-group">
          <label class="form-label" for="sc-${s.id}">Điểm (0–10)</label>
          <input class="form-input mono" id="sc-${s.id}" name="score" type="number" min="0" max="10" step="0.5" value="${s.score ?? s.autoScore ?? 8}" required>
        </div>
        <div class="form-group">
          <label class="form-label" for="st-${s.id}">Kết quả</label>
          <select class="form-select" id="st-${s.id}" name="status">
            <option value="passed" ${s.status === 'passed' ? 'selected' : ''}>Đạt</option>
            <option value="failed" ${s.status === 'failed' ? 'selected' : ''}>Chưa đạt</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="fb-${s.id}">Nhận xét của Giảng viên</label>
          <input class="form-input" id="fb-${s.id}" name="feedback" value="${escapeHtml(s.feedback || '')}" placeholder="Nhận xét về cách trình bày 5 bước...">
        </div>
        <div class="form-group">
          <span class="form-label">Thao tác (${formatDateTime(s.createdAt)})</span>
          <button type="submit" class="btn btn-primary">Lưu điểm &amp; Gửi SV</button>
        </div>
      </form>
    </article>
  `).join('');

  root.querySelectorAll('[data-grade-form]').forEach((f) => {
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = f.dataset.gradeForm;
      const sub = submissions.find((x) => String(x.id) === String(id));
      const score = Number(f.score.value);
      if (!Number.isFinite(score) || score < 0 || score > 10) {
        toast('Điểm phải nằm trong khoảng 0 đến 10.', 'error');
        return;
      }
      const status = f.status.value;
      const feedback = f.feedback.value.trim();

      await api.update('submissions', id, { score, status, feedback });
      // Gửi thông báo tự động tới sinh viên
      await api.create('notifications', {
        userId: sub.userId,
        title: `Bài kiểm định đã được chấm (${score}/10)`,
        body: `Giảng viên đã chấm "${exMap.get(sub.exerciseId) || `Bài #${sub.exerciseId}`}" — Kết quả: ${status === 'passed' ? 'Đạt' : 'Chưa đạt'}. ${feedback}`,
        read: false,
        createdAt: new Date().toISOString()
      });
      toast(`Đã lưu điểm ${score}/10 và gửi thông báo cho ${sub.studentName}!`, 'success');
      load();
    });
  });
}

filterSel.addEventListener('change', renderList);

async function load() {
  renderLoading(root, 4);
  try {
    const [subs, exs] = await Promise.all([
      api.list('submissions', { sort: '-createdAt' }),
      api.list('exercises')
    ]);
    submissions = subs;
    exMap = new Map(exs.map((e) => [e.id, e.title]));
    renderList();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: load });
  }
}

load();
