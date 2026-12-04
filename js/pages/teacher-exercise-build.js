// Quản lý CRUD Bài tập kiểm định 6 dạng + tự sinh tham số & xem trước lời giải bằng hypothesis-engine.js
import { api } from '../api.js';
import { TEST_TYPES, solveTest } from '../modules/hypothesis-engine.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, clearFormErrors, setFieldError, toast } from '../ui.js';

const form = document.getElementById('ex-form');
const typeSel = document.getElementById('ex-type');
const paramsWrap = document.getElementById('ex-dynamic-params');
const paramsErr = document.getElementById('err-ex-params');
const previewBox = document.getElementById('ex-preview-box');
const listEl = document.getElementById('ex-list');
const formTitle = document.getElementById('ex-form-title');

let exercises = [];

for (const [k, meta] of Object.entries(TEST_TYPES)) {
  const opt = document.createElement('option');
  opt.value = k;
  opt.textContent = meta.label;
  typeSel.appendChild(opt);
}

function renderParamFields(testType, existingParams = {}) {
  const meta = TEST_TYPES[testType];
  if (!meta) return;
  paramsWrap.innerHTML = meta.fields.map((f) => `
    <div class="form-group">
      <label class="form-label" for="p-${f.key}">${escapeHtml(f.label)}</label>
      <input class="form-input mono" id="p-${f.key}" name="param_${f.key}" type="number" step="${f.step}"
        value="${existingParams[f.key] ?? f.default}" required>
    </div>
  `).join('');
}

function readAndValidateParams(testType) {
  paramsErr.textContent = '';
  const meta = TEST_TYPES[testType];
  const params = {};
  for (const f of meta.fields) {
    const inp = form.querySelector(`[name="param_${f.key}"]`);
    const v = Number(inp?.value);
    if (!Number.isFinite(v)) {
      paramsErr.textContent = `Tham số "${f.label}" phải là số hợp lệ.`;
      return null;
    }
    params[f.key] = v;
  }

  // Kiểm tra ràng buộc toán học cơ bản
  if (testType === 'mean_z' || testType === 'mean_t') {
    if (params.n < 2) { paramsErr.textContent = 'Cỡ mẫu n phải ≥ 2.'; return null; }
    if (params.sd <= 0) { paramsErr.textContent = 'Độ lệch chuẩn phải > 0.'; return null; }
    if (testType === 'mean_t' && params.n >= 30) { paramsErr.textContent = 'Dạng mean_t dành cho cỡ mẫu nhỏ n < 30.'; return null; }
    if (testType === 'mean_z') params.sigmaKnown = params.n < 30;
  } else if (testType === 'prop_1') {
    if (params.p0 <= 0 || params.p0 >= 1) { paramsErr.textContent = 'Tỷ lệ giả thuyết p₀ phải nằm trong (0, 1).'; return null; }
    if (params.n < 2 || params.x < 0 || params.x > params.n) { paramsErr.textContent = 'Cần n ≥ 2 và 0 ≤ x ≤ n.'; return null; }
  } else if (testType === 'mean_diff_z' || testType === 'mean_diff_t_pooled') {
    if (params.n1 < 2 || params.n2 < 2) { paramsErr.textContent = 'Cỡ mẫu n₁, n₂ phải ≥ 2.'; return null; }
    if (params.sd1 <= 0 || params.sd2 <= 0) { paramsErr.textContent = 'Độ lệch chuẩn phải > 0.'; return null; }
  } else if (testType === 'prop_diff') {
    if (params.n1 < 2 || params.n2 < 2 || params.x1 < 0 || params.x1 > params.n1 || params.x2 < 0 || params.x2 > params.n2) {
      paramsErr.textContent = 'Cần n₁, n₂ ≥ 2 và 0 ≤ xᵢ ≤ nᵢ.';
      return null;
    }
  }
  return params;
}

function buildDraftObject() {
  const testType = form.testType.value;
  const meta = TEST_TYPES[testType];
  const params = readAndValidateParams(testType);
  if (!params) return null;
  return {
    lessonId: meta.lessonId,
    sectionKey: meta.sectionKey,
    testType,
    title: form.title.value.trim(),
    prompt: form.prompt.value.trim(),
    alpha: Number(form.alpha.value),
    tail: form.tail.value,
    params,
    source: 'authored',
    status: 'active'
  };
}

function resetForm() {
  clearFormErrors(form);
  paramsErr.textContent = '';
  previewBox.classList.add('hidden');
  form.reset();
  form.editingId.value = '';
  formTitle.textContent = 'Tạo bài tập kiểm định mới';
  renderParamFields(typeSel.value);
}

function renderList() {
  if (exercises.length === 0) {
    renderEmpty(listEl, { title: 'Chưa có bài tập nào', message: 'Hãy tạo bài tập đầu tiên ở cột bên trái.' });
    return;
  }
  listEl.innerHTML = exercises.map((ex) => {
    const meta = TEST_TYPES[ex.testType];
    return `
      <article class="alert">
        <div class="row-between mb-2">
          <strong>#${ex.id}. ${escapeHtml(ex.title)}</strong>
          <span class="badge ${ex.status === 'disabled' ? 'badge-danger' : 'badge-success'}">${ex.status === 'disabled' ? 'Vô hiệu hóa' : 'Hoạt động'}</span>
        </div>
        <div class="row mb-2">
          <span class="badge badge-primary">${escapeHtml(meta?.shortLabel || ex.testType)}</span>
          <span class="badge mono">α=${ex.alpha} · ${ex.tail}</span>
          ${ex.expected ? `<span class="badge mono">stat=${ex.expected.statistic} (${ex.expected.reject ? 'Bác bỏ' : 'Giữ H₀'})</span>` : ''}
        </div>
        <p class="text-xs text-muted mb-2">${escapeHtml(ex.prompt.slice(0, 140))}${ex.prompt.length > 140 ? '…' : ''}</p>
        <div class="row">
          <button type="button" class="btn btn-outline btn-sm" data-edit="${ex.id}">Sửa</button>
          <button type="button" class="btn btn-secondary btn-sm" data-toggle="${ex.id}">${ex.status === 'disabled' ? 'Kích hoạt' : 'Vô hiệu hóa'}</button>
        </div>
      </article>
    `;
  }).join('');

  listEl.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => {
      const ex = exercises.find((x) => String(x.id) === b.dataset.edit);
      if (!ex) return;
      previewBox.classList.add('hidden');
      form.editingId.value = ex.id;
      form.testType.value = ex.testType || 'mean_z';
      form.title.value = ex.title;
      form.prompt.value = ex.prompt;
      form.tail.value = ex.tail || 'two';
      form.alpha.value = String(ex.alpha || 0.05);
      renderParamFields(form.testType.value, ex.params || {});
      formTitle.textContent = `Chỉnh sửa #${ex.id}: ${ex.title}`;
    });
  });

  listEl.querySelectorAll('[data-toggle]').forEach((b) => {
    b.addEventListener('click', async () => {
      const ex = exercises.find((x) => String(x.id) === b.dataset.toggle);
      const next = ex.status === 'disabled' ? 'active' : 'disabled';
      await api.update('exercises', ex.id, { status: next });
      toast(`Đã chuyển bài tập #${ex.id} sang ${next}.`, 'info');
      load();
    });
  });
}

typeSel.addEventListener('change', () => {
  previewBox.classList.add('hidden');
  renderParamFields(typeSel.value);
});

document.getElementById('btn-ex-preview').addEventListener('click', () => {
  const draft = buildDraftObject();
  if (!draft) return;
  try {
    const sol = solveTest(draft);
    previewBox.classList.remove('hidden');
    previewBox.innerHTML = `
      <strong>Xem trước kết quả máy tính:</strong><br>
      <span class="mono">${sol.statSymbol} = ${sol.statistic.toFixed(3)}</span> ·
      <span class="mono">p-value = ${sol.pValue.toFixed(4)}</span> ·
      Miền bác bỏ: <span class="mono">${escapeHtml(sol.regionLatex)}</span> ·
      <strong>${sol.reject ? 'Bác bỏ H₀' : 'Chưa đủ cơ sở bác bỏ H₀'}</strong>
    `;
  } catch (err) {
    toast(err.message, 'error');
  }
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  const title = form.title.value.trim();
  const prompt = form.prompt.value.trim();
  let ok = true;
  if (title.length < 5) { setFieldError(form.title, 'Tiêu đề cần ít nhất 5 ký tự.'); ok = false; }
  if (prompt.length < 15) { setFieldError(form.prompt, 'Đề bài cần ít nhất 15 ký tự.'); ok = false; }
  const draft = buildDraftObject();
  if (!ok || !draft) return;

  const sol = solveTest(draft);
  const payload = {
    ...draft,
    expected: {
      statistic: Number(sol.statistic.toFixed(3)),
      reject: sol.reject
    }
  };

  if (form.editingId.value) {
    await api.update('exercises', form.editingId.value, payload);
    toast('Đã cập nhật bài tập kiểm định!', 'success');
  } else {
    await api.create('exercises', payload);
    toast('Đã tạo bài tập kiểm định mới!', 'success');
  }
  resetForm();
  load();
});

document.getElementById('btn-ex-reset').addEventListener('click', resetForm);

async function load() {
  renderLoading(listEl, 3);
  try {
    exercises = await api.list('exercises');
    renderList();
  } catch (err) {
    renderError(listEl, { message: err.message, onRetry: load });
  }
}

renderParamFields(typeSel.value);
load();
