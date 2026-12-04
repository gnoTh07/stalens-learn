// Trang bài tập Kiểm định giả thuyết 5 bước + nộp bài vào entity submissions
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { oneSampleTest } from '../modules/calculator.js';
import { renderMarkdown } from '../modules/markdown.js';
import { renderEmpty, escapeHtml, formatDateTime, clearFormErrors, setFieldError, toast } from '../ui.js';

const exSelect = document.getElementById('ex-select');
const exDetail = document.getElementById('ex-detail');
const form = document.getElementById('ht-form');
const stepsPanel = document.getElementById('ht-steps-panel');
const subsEl = document.getElementById('ht-submissions');
const checkBtn = document.getElementById('btn-check-steps');
const session = getSession();

let exercises = [];
let currentEx = null;

function renderExerciseDetail() {
  if (!currentEx) return;
  exDetail.innerHTML = `
    <strong>${escapeHtml(currentEx.title)}</strong><br>
    <p class="text-sm mt-2 mb-2">${escapeHtml(currentEx.prompt)}</p>
    <span class="badge badge-primary mono">${escapeHtml(currentEx.hypothesis)}</span>
    <span class="badge mono">n = ${currentEx.n} · α = ${currentEx.alpha}</span>
  `;
}

function showMachineSteps() {
  if (!currentEx) return;
  const res = oneSampleTest({
    mu0: currentEx.mu0,
    mean: currentEx.sampleMean,
    sd: currentEx.sigma,
    n: currentEx.n,
    alpha: currentEx.alpha,
    tail: currentEx.tail || 'two',
    sigmaKnown: Boolean(currentEx.sigmaKnown)
  });

  stepsPanel.innerHTML = `
    <div class="row-between mb-4">
      <h2 class="card-title">Lời giải kiểm định 5 bước</h2>
      <span class="badge ${res.reject ? 'badge-danger' : 'badge-success'}">${res.reject ? 'Bác bỏ H₀' : 'Không bác bỏ H₀'}</span>
    </div>
    <div class="grid grid-3 mb-4">
      <div class="card kpi-card"><span class="kpi-label">Thống kê ${res.useT ? 't' : 'z'}</span><span class="kpi-value">${res.statistic.toFixed(3)}</span></div>
      <div class="card kpi-card"><span class="kpi-label">Ngưỡng tới hạn</span><span class="kpi-value">${res.critical.toFixed(3)}</span></div>
      <div class="card kpi-card"><span class="kpi-label">p-value</span><span class="kpi-value">${res.pValue.toFixed(4)}</span></div>
    </div>
    <ol class="step-list">
      ${res.steps.map((s) => `<li class="step-item">${renderMarkdown(s)}</li>`).join('')}
    </ol>
  `;

  if (typeof window.renderMathInElement === 'function') {
    window.renderMathInElement(stepsPanel, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }
}

async function loadSubmissions() {
  const subs = await api.list('submissions', { filter: { userId: session.id }, sort: '-createdAt' });
  if (subs.length === 0) {
    renderEmpty(subsEl, { title: 'Chưa nộp bài kiểm định nào', message: 'Hoàn thành biểu mẫu phía trên và bấm Nộp bài để giảng viên chấm.' });
    return;
  }
  const exMap = new Map(exercises.map((e) => [e.id, e.title]));
  const labels = { pending: 'Đang chờ', passed: 'Đạt', failed: 'Chưa đạt' };
  const badges = { pending: 'badge-warning', passed: 'badge-success', failed: 'badge-danger' };

  subsEl.innerHTML = `
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Bài tập</th><th>Thống kê</th><th>Quyết định</th><th>Trạng thái</th><th>Điểm</th><th>Nhận xét GV</th><th>Thời gian</th></tr></thead>
      <tbody>
        ${subs.map((s) => `
          <tr>
            <td><strong>${escapeHtml(exMap.get(s.exerciseId) || `Bài #${s.exerciseId}`)}</strong></td>
            <td class="mono">${s.computedStat}</td>
            <td>${s.decision === 'reject_h0' ? 'Bác bỏ H₀' : 'Không bác bỏ H₀'}</td>
            <td><span class="badge ${badges[s.status] || ''}">${labels[s.status] || s.status}</span></td>
            <td class="mono">${s.score !== null && s.score !== undefined ? `${s.score}/10` : '—'}</td>
            <td class="text-xs">${escapeHtml(s.feedback || '—')}</td>
            <td class="text-xs">${formatDateTime(s.createdAt)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table></div>
  `;
}

exSelect.addEventListener('change', () => {
  currentEx = exercises.find((e) => String(e.id) === exSelect.value);
  renderExerciseDetail();
});

checkBtn.addEventListener('click', showMachineSteps);

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  const statVal = Number(form.computedStat.value);
  const explanation = form.explanation.value.trim();

  let ok = true;
  if (!Number.isFinite(statVal) || form.computedStat.value.trim() === '') {
    setFieldError(form.computedStat, 'Vui lòng nhập giá trị thống kê hợp lệ.');
    ok = false;
  }
  if (explanation.length < 10) {
    setFieldError(form.explanation, 'Vui lòng giải thích suy luận ít nhất 10 ký tự.');
    ok = false;
  }
  if (!ok || !currentEx) return;

  const machine = oneSampleTest({
    mu0: currentEx.mu0,
    mean: currentEx.sampleMean,
    sd: currentEx.sigma,
    n: currentEx.n,
    alpha: currentEx.alpha,
    tail: currentEx.tail || 'two',
    sigmaKnown: Boolean(currentEx.sigmaKnown)
  });

  await api.create('submissions', {
    exerciseId: currentEx.id,
    userId: session.id,
    studentName: session.name,
    computedStat: statVal,
    pValue: Number(machine.pValue.toFixed(4)),
    decision: form.decision.value,
    explanation,
    status: 'pending',
    score: null,
    feedback: '',
    createdAt: new Date().toISOString()
  });
  form.reset();
  toast('Đã nộp bài kiểm định! Chờ giảng viên chấm điểm.', 'success');
  loadSubmissions();
});

async function init() {
  exercises = (await api.list('exercises')).filter((e) => e.status !== 'disabled');
  exSelect.innerHTML = exercises.map((e) => `<option value="${e.id}">${escapeHtml(e.title)}</option>`).join('');
  currentEx = exercises[0] || null;
  renderExerciseDetail();
  loadSubmissions();
}

init();
