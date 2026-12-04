// Cấu hình danh mục phân phối xác suất (Admin)
import { api } from '../api.js';
import { renderLoading, renderError, escapeHtml, toast } from '../ui.js';

const root = document.getElementById('dist-cfg-root');
let dists = [];

function renderList() {
  root.innerHTML = dists.map((d) => `
    <section class="card">
      <div class="row-between mb-2">
        <h2 class="card-title">${escapeHtml(d.name)} <span class="mono text-sm text-muted">(${escapeHtml(d.symbol)})</span></h2>
        <span class="badge ${d.status === 'disabled' ? 'badge-danger' : 'badge-success'}">${d.status === 'disabled' ? 'Tắt' : 'Bật'}</span>
      </div>
      <form data-dist-form="${d.id}">
        <div class="form-group">
          <label class="form-label" for="dd-${d.id}">Mô tả</label>
          <textarea class="form-textarea" id="dd-${d.id}" name="description" rows="2">${escapeHtml(d.description || '')}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label" for="dp-${d.id}">Tham số mặc định (JSON)</label>
          <input class="form-input mono" id="dp-${d.id}" name="defaultJson" value="${escapeHtml(JSON.stringify(d.default || {}))}">
        </div>
        <div class="row-between">
          <button type="submit" class="btn btn-primary btn-sm">Lưu cấu hình</button>
          <button type="button" class="btn btn-secondary btn-sm" data-toggle="${d.id}">${d.status === 'disabled' ? 'Kích hoạt' : 'Vô hiệu hóa'}</button>
        </div>
      </form>
    </section>
  `).join('');

  root.querySelectorAll('[data-dist-form]').forEach((f) => {
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = f.dataset.distForm;
      try {
        const defObj = JSON.parse(f.defaultJson.value);
        await api.update('distributions', id, {
          description: f.description.value.trim(),
          default: defObj
        });
        toast('Đã lưu cấu hình phân phối!', 'success');
        load();
      } catch {
        toast('JSON tham số mặc định không hợp lệ.', 'error');
      }
    });
  });

  root.querySelectorAll('[data-toggle]').forEach((b) => {
    b.addEventListener('click', async () => {
      const d = dists.find((x) => String(x.id) === b.dataset.toggle);
      const next = d.status === 'disabled' ? 'active' : 'disabled';
      await api.update('distributions', d.id, { status: next });
      toast(`Đã chuyển ${d.name} sang ${next}.`, 'info');
      load();
    });
  });
}

async function load() {
  renderLoading(root, 4);
  try {
    dists = await api.list('distributions');
    renderList();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: load });
  }
}

load();
