// Quản lý CRUD & lưu trữ Bộ dữ liệu mẫu (entity datasets)
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { parseNumbers, describe } from '../modules/calculator.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, clearFormErrors, setFieldError, toast } from '../ui.js';

const form = document.getElementById('ds-form');
const listEl = document.getElementById('ds-list');
const formTitle = document.getElementById('ds-form-title');
const session = getSession();

let datasets = [];

function resetForm() {
  clearFormErrors(form);
  form.reset();
  form.editingId.value = '';
  formTitle.textContent = 'Thêm bộ dữ liệu mới';
}

function renderList() {
  if (datasets.length === 0) {
    renderEmpty(listEl, { title: 'Chưa có bộ dữ liệu nào', message: 'Nhập bộ số liệu bên trái để tạo mẫu đầu tiên.' });
    return;
  }
  listEl.innerHTML = datasets.map((ds) => {
    const stat = ds.values?.length ? describe(ds.values) : null;
    return `
      <article class="alert">
        <div class="row-between mb-2">
          <strong>${escapeHtml(ds.name)} ${ds.unit ? `(${escapeHtml(ds.unit)})` : ''}</strong>
          <span class="badge ${ds.status === 'archived' ? 'badge-warning' : 'badge-success'}">${ds.status === 'archived' ? 'Lưu trữ' : 'Hoạt động'}</span>
        </div>
        <p class="text-xs text-muted mb-2">${escapeHtml(ds.description || '')}</p>
        ${stat ? `<p class="mono text-xs mb-2">n = ${stat.n} · x̄ = ${stat.mean.toFixed(2)} · s = ${stat.std.toFixed(2)}</p>` : ''}
        <div class="row">
          <button type="button" class="btn btn-outline btn-sm" data-edit="${ds.id}">Sửa</button>
          <button type="button" class="btn btn-secondary btn-sm" data-archive="${ds.id}">${ds.status === 'archived' ? 'Khôi phục' : 'Lưu trữ'}</button>
        </div>
      </article>
    `;
  }).join('');

  listEl.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => {
      const ds = datasets.find((d) => String(d.id) === b.dataset.edit);
      if (!ds) return;
      form.editingId.value = ds.id;
      form.name.value = ds.name;
      form.unit.value = ds.unit || '';
      form.description.value = ds.description || '';
      form.values.value = (ds.values || []).join('; ');
      formTitle.textContent = `Chỉnh sửa: ${ds.name}`;
    });
  });

  listEl.querySelectorAll('[data-archive]').forEach((b) => {
    b.addEventListener('click', async () => {
      const ds = datasets.find((d) => String(d.id) === b.dataset.archive);
      const next = ds.status === 'archived' ? 'active' : 'archived';
      await api.update('datasets', ds.id, { status: next });
      toast(`Đã chuyển "${ds.name}" sang ${next}.`, 'info');
      load();
    });
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  const name = form.name.value.trim();
  const vals = parseNumbers(form.values.value);
  let ok = true;
  if (name.length < 3) { setFieldError(form.name, 'Tên bộ dữ liệu tối thiểu 3 ký tự.'); ok = false; }
  if (vals.length < 3) { setFieldError(form.values, 'Cần nhập ít nhất 3 số hợp lệ.'); ok = false; }
  if (!ok) return;

  const payload = {
    name,
    unit: form.unit.value.trim(),
    description: form.description.value.trim(),
    values: vals,
    status: 'active',
    createdBy: session.id
  };

  if (form.editingId.value) {
    await api.update('datasets', form.editingId.value, payload);
    toast('Đã cập nhật bộ dữ liệu!', 'success');
  } else {
    await api.create('datasets', payload);
    toast('Đã thêm bộ dữ liệu mới!', 'success');
  }
  resetForm();
  load();
});

document.getElementById('btn-ds-reset').addEventListener('click', resetForm);

async function load() {
  renderLoading(listEl, 3);
  try {
    datasets = await api.list('datasets');
    renderList();
  } catch (err) {
    renderError(listEl, { message: err.message, onRetry: load });
  }
}

load();
