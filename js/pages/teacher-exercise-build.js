// Quản lý CRUD Bài tập kiểm định giả thuyết (entity exercises)
import { api } from '../api.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, clearFormErrors, setFieldError, toast } from '../ui.js';

const form = document.getElementById('ex-form');
const listEl = document.getElementById('ex-list');
const formTitle = document.getElementById('ex-form-title');

let exercises = [];

function resetForm() {
  clearFormErrors(form);
  form.reset();
  form.editingId.value = '';
  formTitle.textContent = 'Tạo bài tập mới';
}

function renderList() {
  if (exercises.length === 0) {
    renderEmpty(listEl, { title: 'Chưa có bài tập nào', message: 'Hãy tạo bài tập đầu tiên ở cột bên trái.' });
    return;
  }
  listEl.innerHTML = exercises.map((ex) => `
    <article class="alert">
      <div class="row-between mb-2">
        <strong>${escapeHtml(ex.title)}</strong>
        <span class="badge ${ex.status === 'disabled' ? 'badge-danger' : 'badge-success'}">${ex.status === 'disabled' ? 'Vô hiệu hóa' : 'Hoạt động'}</span>
      </div>
      <p class="text-xs text-muted mb-2">${escapeHtml(ex.prompt)}</p>
      <p class="mono text-xs mb-2">${escapeHtml(ex.hypothesis)} · n=${ex.n} · α=${ex.alpha}</p>
      <div class="row">
        <button type="button" class="btn btn-outline btn-sm" data-edit="${ex.id}">Sửa</button>
        <button type="button" class="btn btn-secondary btn-sm" data-toggle="${ex.id}">${ex.status === 'disabled' ? 'Kích hoạt' : 'Vô hiệu hóa'}</button>
      </div>
    </article>
  `).join('');

  listEl.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => {
      const ex = exercises.find((x) => String(x.id) === b.dataset.edit);
      if (!ex) return;
      form.editingId.value = ex.id;
      form.title.value = ex.title;
      form.prompt.value = ex.prompt;
      form.mu0.value = ex.mu0;
      form.sampleMean.value = ex.sampleMean;
      form.sigma.value = ex.sigma;
      form.n.value = ex.n;
      form.tail.value = ex.tail || 'two';
      form.alpha.value = String(ex.alpha || 0.05);
      form.sigmaKnown.checked = Boolean(ex.sigmaKnown);
      form.answerSteps.value = (ex.answerSteps || []).join('\n');
      formTitle.textContent = `Chỉnh sửa: ${ex.title}`;
    });
  });

  listEl.querySelectorAll('[data-toggle]').forEach((b) => {
    b.addEventListener('click', async () => {
      const ex = exercises.find((x) => String(x.id) === b.dataset.toggle);
      const next = ex.status === 'disabled' ? 'active' : 'disabled';
      await api.update('exercises', ex.id, { status: next });
      toast(`Đã chuyển bài tập sang trạng thái ${next}.`, 'info');
      load();
    });
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  const title = form.title.value.trim();
  const prompt = form.prompt.value.trim();
  let ok = true;
  if (title.length < 5) { setFieldError(form.title, 'Tiêu đề cần ít nhất 5 ký tự.'); ok = false; }
  if (prompt.length < 15) { setFieldError(form.prompt, 'Đề bài cần ít nhất 15 ký tự.'); ok = false; }
  if (!ok) return;

  const mu0 = Number(form.mu0.value);
  const tail = form.tail.value;
  const h1Sign = tail === 'right' ? '>' : tail === 'left' ? '<' : '≠';
  const payload = {
    lessonId: 11,
    title,
    prompt,
    hypothesis: `H0: μ = ${mu0}, H1: μ ${h1Sign} ${mu0}`,
    mu0,
    sampleMean: Number(form.sampleMean.value),
    sigma: Number(form.sigma.value),
    n: Number(form.n.value),
    alpha: Number(form.alpha.value),
    tail,
    sigmaKnown: form.sigmaKnown.checked,
    answerSteps: form.answerSteps.value.split('\n').map((s) => s.trim()).filter(Boolean),
    status: 'active'
  };

  if (form.editingId.value) {
    await api.update('exercises', form.editingId.value, payload);
    toast('Đã cập nhật bài tập!', 'success');
  } else {
    await api.create('exercises', payload);
    toast('Đã tạo bài tập mới!', 'success');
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

load();
