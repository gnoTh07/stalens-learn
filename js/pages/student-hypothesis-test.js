// Trang luyện tập Kiểm định giả thuyết 5 bước chấm ngay + nộp bài cho Giảng viên
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { TEST_TYPES, solveTest, buildStepQuestions, gradeStep } from '../modules/hypothesis-engine.js';
import { renderMarkdown } from '../modules/markdown.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, formatDateTime, toast } from '../ui.js';

const filterTypeEl = document.getElementById('ht-filter-type');
const filterStatusEl = document.getElementById('ht-filter-status');
const listEl = document.getElementById('ht-exercise-list');
const workspaceEl = document.getElementById('ht-workspace');
const subsEl = document.getElementById('ht-submissions');
const progBadge = document.getElementById('ht-progress-badge');
const progPct = document.getElementById('ht-progress-pct');
const progFill = document.getElementById('ht-progress-fill');
const session = getSession();

let exercises = [];
let submissions = [];
let currentEx = null;
let currentSol = null;
let currentQuestions = [];
let unlockedStep = 1; // 1..5, sau bước 5 = 6 (hoàn thành)
let stepResults = []; // [{step, answer, correct, normalized}]
let showMachineSolution = false;

for (const [k, meta] of Object.entries(TEST_TYPES)) {
  const opt = document.createElement('option');
  opt.value = k;
  opt.textContent = meta.label;
  filterTypeEl.appendChild(opt);
}

function renderKaTeX(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  window.renderMathInElement(el, {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false }
    ],
    throwOnError: false
  });
}

function latestSubFor(exId) {
  return submissions.find((s) => Number(s.exerciseId) === Number(exId)) || null;
}

function updateProgress() {
  const submittedIds = new Set(submissions.map((s) => Number(s.exerciseId)));
  const done = exercises.filter((e) => submittedIds.has(Number(e.id))).length;
  const total = exercises.length || 1;
  const pct = Math.round((done / total) * 100);
  progBadge.textContent = `Đã nộp ${done}/${exercises.length} bài`;
  progPct.textContent = `${pct}%`;
  progFill.style.width = `${pct}%`;
}

function renderExerciseList() {
  const tf = filterTypeEl.value;
  const sf = filterStatusEl.value;

  const filtered = exercises.filter((ex) => {
    if (tf !== 'all' && ex.testType !== tf) return false;
    const sub = latestSubFor(ex.id);
    if (sf === 'todo' && sub) return false;
    if (sf === 'submitted' && !sub) return false;
    return true;
  });

  if (filtered.length === 0) {
    renderEmpty(listEl, { title: 'Không có bài phù hợp', message: 'Thử đổi bộ lọc dạng bài hoặc trạng thái.' });
    return;
  }

  listEl.innerHTML = filtered.map((ex) => {
    const meta = TEST_TYPES[ex.testType];
    const sub = latestSubFor(ex.id);
    const active = currentEx && Number(currentEx.id) === Number(ex.id);
    const scoreTag = sub
      ? sub.score !== null && sub.score !== undefined
        ? `<span class="badge badge-success">GV: ${sub.score}/10</span>`
        : sub.autoScore !== undefined
          ? `<span class="badge badge-info">Tự chấm: ${sub.autoScore}/10</span>`
          : '<span class="badge badge-warning">Đã nộp</span>'
      : '<span class="badge">Chưa nộp</span>';

    return `
      <button type="button" class="ht-item ${active ? 'active' : ''}" data-pick-ex="${ex.id}">
        <div class="row-between mb-2">
          <span class="badge badge-primary">${escapeHtml(meta?.shortLabel || ex.testType)}</span>
          ${scoreTag}
        </div>
        <div class="text-sm"><strong>#${ex.id}. ${escapeHtml(ex.title)}</strong></div>
        <div class="text-xs text-muted mt-2">Bài ${ex.lessonId} · α = ${ex.alpha}</div>
      </button>
    `;
  }).join('');

  listEl.querySelectorAll('[data-pick-ex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ex = exercises.find((e) => String(e.id) === btn.dataset.pickEx);
      if (ex) selectExercise(ex);
    });
  });
}

function selectExercise(ex) {
  currentEx = ex;
  currentSol = solveTest(ex);
  currentQuestions = buildStepQuestions(ex, currentSol);
  unlockedStep = 1;
  stepResults = [];
  showMachineSolution = false;
  renderExerciseList();
  renderWorkspace();
}

function renderWorkspace() {
  if (!currentEx) {
    renderEmpty(workspaceEl, { title: 'Chọn một bài tập bên trái', message: 'Mỗi bài gồm 5 bước kiểm định có chấm điểm tự động ngay lập tức.' });
    return;
  }

  const meta = TEST_TYPES[currentEx.testType];
  const stepPillsHtml = [1, 2, 3, 4, 5].map((s) => {
    const res = stepResults.find((r) => r.step === s);
    const cls = res ? (res.correct ? 'ok' : 'bad') : s === unlockedStep ? 'current' : '';
    const icon = res ? (res.correct ? '✓' : '✗') : s;
    return `<div class="ht-step-pill ${cls}">Bước ${icon}</div>`;
  }).join('');

  const stepsHtml = currentQuestions.map((q) => {
    const res = stepResults.find((r) => r.step === q.step);
    const isLocked = q.step > unlockedStep;

    if (isLocked) {
      return `
        <div class="ht-step-card locked">
          <strong>Bước ${q.step}</strong> — <span class="text-xs text-muted">Hoàn thành Bước ${q.step - 1} để mở khóa.</span>
        </div>
      `;
    }

    let inputHtml = '';
    if (q.kind === 'mcq') {
      inputHtml = `
        <div class="ht-radio-list">
          ${q.options.map((opt) => {
            let optCls = '';
            if (res) {
              if (opt.id === q.answer) optCls = 'is-right';
              else if (res.answer === opt.id) optCls = 'is-wrong';
            }
            const checked = res && res.answer === opt.id ? 'checked' : '';
            return `
              <label class="ht-radio-opt ${optCls}">
                <input type="radio" name="step-${q.step}" value="${opt.id}" ${checked} ${res ? 'disabled' : ''}>
                <span class="mono"><strong>${opt.id}.</strong></span>
                <span>${renderMarkdown(opt.text)}</span>
              </label>
            `;
          }).join('')}
        </div>
      `;
    } else {
      inputHtml = `
        <div class="form-group mt-2">
          <input class="form-input mono" type="text" name="step-${q.step}" id="input-step-${q.step}"
            value="${res ? escapeHtml(res.answer) : ''}" ${res ? 'disabled' : ''} placeholder="VD: -2,83 hoặc 2.04">
        </div>
      `;
    }

    const actionHtml = res
      ? `
        <div class="alert ${res.correct ? 'alert-success' : 'alert-danger'} mt-2">
          <strong>${res.correct ? '✅ Chính xác!' : `❌ Chưa đúng (Đáp án đúng: ${escapeHtml(String(q.answer))})`}</strong>
          <div class="mt-2">${renderMarkdown(q.explain)}</div>
        </div>
      `
      : `<button type="button" class="btn btn-primary btn-sm" data-check-step="${q.step}">Kiểm tra Bước ${q.step}</button>`;

    return `
      <div class="ht-step-card">
        <div class="text-sm">${renderMarkdown(q.prompt)}</div>
        ${inputHtml}
        ${actionHtml}
      </div>
    `;
  }).join('');

  const isAllDone = stepResults.length === 5;
  const correctSteps = stepResults.filter((r) => r.correct).length;
  const autoScore = correctSteps * 2;

  const summaryHtml = isAllDone
    ? `
      <section class="alert alert-info mt-4">
        <div class="row-between mb-2">
          <strong>🎯 Kết quả tự chấm 5 bước: ${correctSteps}/5 bước đúng</strong>
          <span class="badge badge-primary mono">Điểm tự chấm: ${autoScore}/10</span>
        </div>
        <div class="row mt-2">
          <button type="button" class="btn btn-outline btn-sm" id="btn-toggle-machine">${showMachineSolution ? 'Ẩn lời giải máy' : '🔍 Xem lời giải đầy đủ bằng máy'}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-retry-ex">↻ Làm lại bài này</button>
        </div>
      </section>

      ${showMachineSolution ? `
        <div class="card mb-4">
          <h3 class="card-title mb-2">Lời giải đầy đủ 5 bước bằng máy</h3>
          <ol class="step-list">
            ${currentSol.steps.map((s) => `<li class="step-item">${renderMarkdown(s)}</li>`).join('')}
          </ol>
        </div>
      ` : ''}

      <form id="ht-submit-form" class="card">
        <h3 class="card-title mb-2">Nộp bài cho Giảng viên chấm &amp; nhận xét</h3>
        <div class="form-group">
          <label class="form-label" for="ht-note">Giải thích bổ sung của bạn (không bắt buộc)</label>
          <textarea class="form-textarea" id="ht-note" name="explanation" rows="3" placeholder="Ghi chú thêm cách bạn suy luận hoặc câu hỏi cho giảng viên..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary">📤 Nộp bài cho Giảng viên</button>
      </form>
    `
    : '';

  workspaceEl.innerHTML = `
    <div class="row-between mb-2">
      <span class="badge badge-primary">${escapeHtml(meta?.label || currentEx.testType)}</span>
      <span class="badge">Bài ${currentEx.lessonId} · Mục ${escapeHtml(currentEx.sectionKey || '')} · α = ${currentEx.alpha}</span>
    </div>
    <h2 class="card-title mb-2">#${currentEx.id}. ${escapeHtml(currentEx.title)}</h2>
    <div class="alert">${renderMarkdown(currentEx.prompt)}</div>

    <div class="ht-stepper-bar" aria-label="Tiến trình 5 bước">${stepPillsHtml}</div>

    <div>${stepsHtml}</div>
    ${summaryHtml}
  `;

  renderKaTeX(workspaceEl);

  // Bắt sự kiện kiểm tra từng bước
  workspaceEl.querySelectorAll('[data-check-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stepNum = Number(btn.dataset.checkStep);
      const q = currentQuestions.find((x) => x.step === stepNum);
      let rawVal = '';
      if (q.kind === 'mcq') {
        const checked = workspaceEl.querySelector(`input[name="step-${stepNum}"]:checked`);
        if (!checked) {
          toast('Vui lòng chọn một đáp án trước khi kiểm tra.', 'warning');
          return;
        }
        rawVal = checked.value;
      } else {
        const inp = workspaceEl.querySelector(`#input-step-${stepNum}`);
        rawVal = inp?.value.trim() || '';
        if (!rawVal) {
          toast('Vui lòng nhập giá trị thống kê trước khi kiểm tra.', 'warning');
          return;
        }
      }

      const graded = gradeStep(q, rawVal);
      stepResults.push({
        step: stepNum,
        answer: rawVal,
        normalized: graded.normalized,
        correct: graded.correct
      });
      unlockedStep = stepNum + 1;
      renderWorkspace();
    });
  });

  workspaceEl.querySelector('#btn-toggle-machine')?.addEventListener('click', () => {
    showMachineSolution = !showMachineSolution;
    renderWorkspace();
  });

  workspaceEl.querySelector('#btn-retry-ex')?.addEventListener('click', () => {
    selectExercise(currentEx);
  });

  workspaceEl.querySelector('#ht-submit-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const step3 = stepResults.find((r) => r.step === 3);
    const step5 = stepResults.find((r) => r.step === 5);
    const q5 = currentQuestions.find((q) => q.step === 5);
    const chosenOptText = q5?.options?.find((o) => o.id === step5?.answer)?.text || '';
    const decision = chosenOptText.startsWith('Bác bỏ $H_0$') ? 'reject_h0' : 'keep_h0';
    const note = e.currentTarget.explanation.value.trim();

    await api.create('submissions', {
      exerciseId: currentEx.id,
      userId: session.id,
      studentName: session.name,
      computedStat: step3?.normalized ?? 0,
      pValue: Number(currentSol.pValue.toFixed(4)),
      decision,
      explanation: note || `Hoàn thành 5 bước tự chấm (${correctSteps}/5 bước đúng).`,
      stepResults: stepResults.map((r) => ({ step: r.step, answer: r.answer, correct: r.correct })),
      autoScore,
      status: 'pending',
      score: null,
      feedback: '',
      createdAt: new Date().toISOString()
    });
    toast(`Đã nộp bài #${currentEx.id} (tự chấm ${autoScore}/10) cho Giảng viên!`, 'success');
    await loadSubmissions();
    updateProgress();
    renderExerciseList();
  });
}

async function loadSubmissions() {
  submissions = await api.list('submissions', { filter: { userId: session.id }, sort: '-createdAt' });
  if (submissions.length === 0) {
    renderEmpty(subsEl, { title: 'Chưa nộp bài kiểm định nào', message: 'Hoàn thành 5 bước ở một bài bất kỳ và bấm Nộp bài.' });
    return;
  }
  const exMap = new Map(exercises.map((e) => [Number(e.id), e.title]));
  const labels = { pending: 'Đang chờ', passed: 'Đạt', failed: 'Chưa đạt' };
  const badges = { pending: 'badge-warning', passed: 'badge-success', failed: 'badge-danger' };

  subsEl.innerHTML = `
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Bài tập</th><th>Thống kê</th><th>Tự chấm</th><th>Trạng thái</th><th>Điểm GV</th><th>Nhận xét GV</th><th>Thời gian</th></tr></thead>
      <tbody>
        ${submissions.map((s) => `
          <tr>
            <td><strong>${escapeHtml(exMap.get(Number(s.exerciseId)) || `Bài #${s.exerciseId}`)}</strong></td>
            <td class="mono">${s.computedStat}</td>
            <td class="mono">${s.autoScore !== undefined ? `${s.autoScore}/10` : '—'}</td>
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

filterTypeEl.addEventListener('change', renderExerciseList);
filterStatusEl.addEventListener('change', renderExerciseList);

async function init() {
  renderLoading(workspaceEl, 5);
  try {
    exercises = (await api.list('exercises')).filter((e) => e.status !== 'disabled');
    for (let i = 0; i < 20; i++) {
      if (typeof window.renderMathInElement === 'function') break;
      await new Promise((r) => setTimeout(r, 50));
    }
    await loadSubmissions();
    updateProgress();
    if (exercises.length > 0) {
      selectExercise(exercises[0]);
    } else {
      renderExerciseList();
      renderWorkspace();
    }
  } catch (err) {
    renderError(workspaceEl, { message: err.message, onRetry: init });
  }
}

init();
