// Distribution Explorer: tương tác 4 phân phối từ entity distributions + tô diện tích [a, b] + lưu cấu hình
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { renderDistributionSvg } from '../modules/distribution.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, formatDateTime, toast } from '../ui.js';

const root = document.getElementById('explorer-root');
const savedListEl = document.getElementById('saved-dist-list');
const saveBtn = document.getElementById('btn-save-dist');
const session = getSession();

let distributions = [];
let currentDist = null;
let paramsState = {};
let rangeA = -1;
let rangeB = 1;
let lastProb = 0;

function defaultRangeFor(code, p) {
  if (code === 'normal') return [p.mu - p.sigma, p.mu + p.sigma];
  if (code === 'binomial') return [0, Math.floor(p.n * p.p)];
  if (code === 'poisson') return [0, Math.round(p.lambda)];
  return [-1.96, 1.96];
}

function sliderMeta(paramName) {
  const map = {
    mu: { label: 'Kỳ vọng μ', min: -5, max: 5, step: 0.5 },
    sigma: { label: 'Độ lệch chuẩn σ', min: 0.4, max: 3, step: 0.1 },
    n: { label: 'Số phép thử n', min: 2, max: 30, step: 1 },
    p: { label: 'Xác suất thành công p', min: 0.05, max: 0.95, step: 0.05 },
    lambda: { label: 'Tốc độ trung bình λ', min: 0.5, max: 12, step: 0.5 },
    df: { label: 'Bậc tự do df', min: 1, max: 30, step: 1 }
  };
  return map[paramName] || { label: paramName, min: 0, max: 10, step: 1 };
}

function renderExplorer() {
  if (!currentDist) return;
  const { svg, probability } = renderDistributionSvg({
    type: currentDist.code,
    params: paramsState,
    a: rangeA,
    b: rangeB
  });
  lastProb = probability;

  const slidersHtml = (currentDist.params || []).map((pName) => {
    const meta = sliderMeta(pName);
    const val = paramsState[pName];
    return `
      <div class="slider-group">
        <div class="slider-head">
          <label for="sl-${pName}">${meta.label}</label>
          <span class="mono" id="val-${pName}">${val}</span>
        </div>
        <input class="range-input" id="sl-${pName}" data-param="${pName}" type="range" min="${meta.min}" max="${meta.max}" step="${meta.step}" value="${val}">
      </div>
    `;
  }).join('');

  root.innerHTML = `
    <section class="card">
      <div class="form-group">
        <label class="form-label" for="dist-select">Chọn phân phối xác suất</label>
        <select class="form-select" id="dist-select">
          ${distributions.map((d) => `<option value="${d.code}" ${d.code === currentDist.code ? 'selected' : ''}>${escapeHtml(d.name)} (${escapeHtml(d.symbol)})</option>`).join('')}
        </select>
      </div>
      <p class="text-sm text-muted mb-4">${escapeHtml(currentDist.description || '')}</p>
      ${slidersHtml}
      <div class="form-row mt-4">
        <div class="form-group">
          <label class="form-label" for="range-a">Cận dưới a</label>
          <input class="form-input mono" id="range-a" type="number" step="0.1" value="${rangeA}">
        </div>
        <div class="form-group">
          <label class="form-label" for="range-b">Cận trên b</label>
          <input class="form-input mono" id="range-b" type="number" step="0.1" value="${rangeB}">
        </div>
      </div>
    </section>

    <section class="chart-panel">
      <div class="row-between mb-2">
        <h2 class="card-title">${escapeHtml(currentDist.name)}</h2>
        <span class="badge badge-game mono" id="prob-out">P(${rangeA} ≤ X ≤ ${rangeB}) = ${probability.toFixed(4)}</span>
      </div>
      <div id="dist-svg-wrap">${svg}</div>
      <p class="text-xs text-muted mt-4">Vùng màu vàng biểu thị xác suất biến ngẫu nhiên rơi vào đoạn [${Math.min(rangeA, rangeB)}; ${Math.max(rangeA, rangeB)}].</p>
    </section>
  `;

  root.querySelector('#dist-select').addEventListener('change', (e) => {
    currentDist = distributions.find((d) => d.code === e.target.value);
    paramsState = { ...currentDist.default };
    [rangeA, rangeB] = defaultRangeFor(currentDist.code, paramsState);
    renderExplorer();
  });

  const updateChartOnly = () => {
    const res = renderDistributionSvg({ type: currentDist.code, params: paramsState, a: rangeA, b: rangeB });
    lastProb = res.probability;
    root.querySelector('#dist-svg-wrap').innerHTML = res.svg;
    root.querySelector('#prob-out').textContent = `P(${rangeA} ≤ X ≤ ${rangeB}) = ${res.probability.toFixed(4)}`;
  };

  root.querySelectorAll('[data-param]').forEach((sl) => {
    sl.addEventListener('input', () => {
      const pName = sl.dataset.param;
      paramsState[pName] = Number(sl.value);
      root.querySelector(`#val-${pName}`).textContent = sl.value;
      updateChartOnly();
    });
  });

  root.querySelector('#range-a').addEventListener('input', (e) => {
    rangeA = Number(e.target.value);
    updateChartOnly();
  });
  root.querySelector('#range-b').addEventListener('input', (e) => {
    rangeB = Number(e.target.value);
    updateChartOnly();
  });
}

async function loadSaved() {
  const list = await api.list('calculations', { filter: { userId: session.id, type: 'distribution' }, sort: '-createdAt' });
  if (list.length === 0) {
    renderEmpty(savedListEl, { title: 'Chưa lưu cấu hình nào', message: 'Bấm "Lưu cấu hình này" để lưu lại tham số phân phối yêu thích.' });
    return;
  }
  savedListEl.innerHTML = `
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Phân phối</th><th>Tham số</th><th>Khoảng [a, b]</th><th>Xác suất</th><th>Thời gian</th><th></th></tr></thead>
      <tbody>
        ${list.map((c) => `
          <tr>
            <td><strong>${escapeHtml(c.distName)}</strong></td>
            <td class="mono text-xs">${escapeHtml(JSON.stringify(c.params))}</td>
            <td class="mono">[${c.rangeA}; ${c.rangeB}]</td>
            <td class="mono"><strong>${Number(c.probability).toFixed(4)}</strong></td>
            <td class="text-xs">${formatDateTime(c.createdAt)}</td>
            <td><button type="button" class="btn btn-ghost btn-sm" data-del-calc="${c.id}">Xóa</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table></div>
  `;
  savedListEl.querySelectorAll('[data-del-calc]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await api.remove('calculations', btn.dataset.delCalc);
      toast('Đã xóa cấu hình đã lưu.', 'info');
      loadSaved();
    });
  });
}

saveBtn.addEventListener('click', async () => {
  if (!currentDist) return;
  await api.create('calculations', {
    userId: session.id,
    type: 'distribution',
    distCode: currentDist.code,
    distName: currentDist.name,
    params: { ...paramsState },
    rangeA,
    rangeB,
    probability: Number(lastProb.toFixed(4)),
    createdAt: new Date().toISOString()
  });
  toast('Đã lưu cấu hình phân phối!', 'success');
  loadSaved();
});

async function init() {
  renderLoading(root, 4);
  try {
    const all = await api.list('distributions');
    distributions = all.filter((d) => d.status !== 'disabled');
    if (distributions.length === 0) {
      renderEmpty(root, { title: 'Chưa có phân phối hoạt động', message: 'Quản trị viên chưa kích hoạt phân phối nào.' });
      return;
    }
    currentDist = distributions[0];
    paramsState = { ...currentDist.default };
    [rangeA, rangeB] = defaultRangeFor(currentDist.code, paramsState);
    renderExplorer();
    await loadSaved();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

init();
