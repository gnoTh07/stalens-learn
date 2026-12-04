// Quản lý CRUD thuật ngữ Smart Wiki của Giảng viên
import { api } from '../api.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, clearFormErrors, setFieldError, confirmDialog, toast } from '../ui.js';

const root = document.getElementById('gm-root');
const searchIn = document.getElementById('gm-search');
const lessonSel = document.getElementById('gm-lesson');
const modal = document.getElementById('gm-modal');
const form = document.getElementById('gm-form');

let terms = [];

for (let i = 1; i <= 14; i++) {
  const o = document.createElement('option');
  o.value = String(i);
  o.textContent = `Bài ${i}`;
  lessonSel.appendChild(o);
}

function openModal(item = null) {
  clearFormErrors(form);
  form.reset();
  form.editingId.value = item ? item.id : '';
  form.id.value = item ? item.id : '';
  form.id.disabled = Boolean(item);
  form.term.value = item?.term || '';
  form.lessonId.value = item?.lessonId || 1;
  form.aliases.value = (item?.aliases || []).join(', ');
  form.shortDesc.value = item?.shortDesc || '';
  form.formula.value = item?.formula || '';
  form.example.value = item?.example || '';
  form.anchorId.value = item?.anchorId || '';
  form.relatedIds.value = (item?.relatedIds || []).join(', ');
  document.getElementById('gm-modal-title').textContent = item ? `Sửa thuật ngữ: ${item.term}` : 'Thêm thuật ngữ Smart Wiki';
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function renderTable() {
  const q = searchIn.value.trim().toLowerCase();
  const lf = lessonSel.value;
  const list = terms.filter((t) => {
    if (lf !== 'all' && String(t.lessonId) !== lf) return false;
    if (q && !`${t.term} ${t.id} ${t.shortDesc}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (list.length === 0) {
    renderEmpty(root, { title: 'Không có thuật ngữ phù hợp', message: 'Thử từ khóa khác hoặc thêm thuật ngữ mới.' });
    return;
  }

  root.innerHTML = `
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Mã</th><th>Thuật ngữ</th><th>Bài</th><th>Giải thích ngắn</th><th>Thao tác</th></tr></thead>
      <tbody>
        ${list.map((t) => `
          <tr>
            <td class="mono text-xs">${escapeHtml(t.id)}</td>
            <td><strong>${escapeHtml(t.term)}</strong></td>
            <td>Bài ${t.lessonId}</td>
            <td class="text-xs">${escapeHtml(t.shortDesc)}</td>
            <td>
              <div class="row">
                <button type="button" class="btn btn-outline btn-sm" data-edit="${escapeHtml(t.id)}">Sửa</button>
                <button type="button" class="btn btn-ghost btn-sm" data-del="${escapeHtml(t.id)}">Xóa</button>
              </div>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table></div>
  `;

  root.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => openModal(terms.find((t) => t.id === b.dataset.edit)));
  });
  root.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', async () => {
      const ok = await confirmDialog({ title: 'Xóa thuật ngữ?', message: `Xóa thuật ngữ "${b.dataset.del}" khỏi từ điển?`, danger: true });
      if (!ok) return;
      await api.remove('glossary', b.dataset.del);
      toast('Đã xóa thuật ngữ.', 'info');
      load();
    });
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  const editingId = form.editingId.value;
  const id = form.id.value.trim().toLowerCase();
  const term = form.term.value.trim();
  const shortDesc = form.shortDesc.value.trim();

  let ok = true;
  if (!/^[a-z0-9-]+$/.test(id)) { setFieldError(form.id, 'Slug chỉ gồm chữ thường, số và dấu gạch ngang.'); ok = false; }
  if (term.length < 2) { setFieldError(form.term, 'Tên thuật ngữ tối thiểu 2 ký tự.'); ok = false; }
  if (shortDesc.length < 10) { setFieldError(form.shortDesc, 'Giải thích tối thiểu 10 ký tự.'); ok = false; }
  if (!ok) return;

  const payload = {
    id,
    term,
    lessonId: Number(form.lessonId.value) || 1,
    lessonTitle: `Bài ${Number(form.lessonId.value) || 1}`,
    aliases: form.aliases.value.split(',').map((s) => s.trim()).filter(Boolean),
    shortDesc,
    formula: form.formula.value.trim(),
    example: form.example.value.trim(),
    anchorId: form.anchorId.value.trim() || `bai-${form.lessonId.value}-${form.lessonId.value}-1`,
    relatedIds: form.relatedIds.value.split(',').map((s) => s.trim()).filter(Boolean)
  };

  if (editingId) {
    await api.update('glossary', editingId, payload);
    toast('Đã cập nhật thuật ngữ!', 'success');
  } else {
    if (terms.some((t) => t.id === id)) {
      setFieldError(form.id, 'Mã thuật ngữ này đã tồn tại.');
      return;
    }
    await api.create('glossary', payload);
    toast('Đã thêm thuật ngữ mới!', 'success');
  }
  closeModal();
  load();
});

document.getElementById('btn-add-term').addEventListener('click', () => openModal(null));
document.getElementById('gm-close').addEventListener('click', closeModal);
document.getElementById('gm-cancel').addEventListener('click', closeModal);
searchIn.addEventListener('input', renderTable);
lessonSel.addEventListener('change', renderTable);

async function load() {
  renderLoading(root, 4);
  try {
    terms = await api.list('glossary');
    renderTable();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: load });
  }
}

load();
