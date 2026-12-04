// Máy tính thống kê có giải từng bước (KaTeX) + Histogram SVG + lưu lịch sử calculations
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { parseNumbers, describe, confidenceInterval } from '../modules/calculator.js';
import { renderBarChartSvg } from '../modules/charts.js';
import { renderEmpty, escapeHtml, formatDateTime, clearFormErrors, setFieldError, toast } from '../ui.js';

const form = document.getElementById('calc-form');
const presetSelect = document.getElementById('dataset-preset');
const resultPanel = document.getElementById('calc-result-panel');
const historyEl = document.getElementById('calc-history');
const saveBtn = document.getElementById('btn-save-calc');
const session = getSession();

let datasets = [];
let lastResult = null;

function buildHistogram(values, bins = 5) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (min === max) return { labels: [String(min)], counts: [values.length] };
  const step = (max - min) / bins;
  const counts = Array(bins).fill(0);
  const labels = Array.from({ length: bins }, (_, i) => `${(min + i * step).toFixed(1)}`);
  for (const v of values) {
    const idx = Math.min(bins - 1, Math.floor((v - min) / step));
    counts[idx]++;
  }
  return { labels, counts };
}

function runCalculation() {
  clearFormErrors(form);
  const values = parseNumbers(form.values.value);
  if (values.length < 2) {
    setFieldError(form.values, 'Vui lòng nhập ít nhất 2 số hợp lệ.');
    return null;
  }

  const desc = describe(values);
  const level = Number(form.ciLevel.value) || 0.95;
  const knownSigmaRaw = form.knownSigma.value.trim();
  const sigmaKnown = knownSigmaRaw !== '' && Number(knownSigmaRaw) > 0;
  const sd = sigmaKnown ? Number(knownSigmaRaw) : desc.std;
  const ci = confidenceInterval({ mean: desc.mean, sd, n: desc.n, level, sigmaKnown });
  const hist = buildHistogram(values, Math.min(6, Math.max(3, Math.ceil(Math.sqrt(values.length)))));

  lastResult = {
    datasetName: form.name.value.trim() || 'Bộ số liệu',
    values,
    mean: Number(desc.mean.toFixed(4)),
    std: Number(desc.std.toFixed(4)),
    ciLevel: level,
    ciLower: Number(ci.lower.toFixed(4)),
    ciUpper: Number(ci.upper.toFixed(4))
  };

  resultPanel.innerHTML = `
    <h2 class="card-title mb-4">Kết quả &amp; Biểu đồ</h2>
    <div class="grid grid-3 mb-4">
      <div class="card kpi-card"><span class="kpi-label">Trung bình x̄</span><span class="kpi-value">${desc.mean.toFixed(4)}</span></div>
      <div class="card kpi-card"><span class="kpi-label">Độ lệch chuẩn s</span><span class="kpi-value">${desc.std.toFixed(4)}</span></div>
      <div class="card kpi-card"><span class="kpi-label">Trung vị / n</span><span class="kpi-value">${desc.median.toFixed(2)}</span><span class="kpi-sub">n = ${desc.n}</span></div>
    </div>
    <div class="alert alert-info mono">
      <strong>Khoảng tin cậy ${(level * 100).toFixed(0)}%:</strong> (${ci.lower.toFixed(4)} ; ${ci.upper.toFixed(4)})
    </div>
    ${renderBarChartSvg({ labels: hist.labels, counts: hist.counts, height: 155, color: 'var(--accent-primary)' })}
    <h3 class="card-title mt-4 mb-2">Các bước tính chi tiết</h3>
    <ol class="step-list">
      ${[...desc.steps, ...ci.steps].map((s) => `<li class="step-item">${s}</li>`).join('')}
    </ol>
  `;

  if (typeof window.renderMathInElement === 'function') {
    window.renderMathInElement(resultPanel, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }
  return lastResult;
}

async function loadHistory() {
  const list = await api.list('calculations', { filter: { userId: session.id }, sort: '-createdAt' });
  const statCalcs = list.filter((c) => c.type !== 'distribution');
  if (statCalcs.length === 0) {
    renderEmpty(historyEl, { title: 'Chưa có lịch sử tính toán', message: 'Hãy nhập số liệu và bấm "Lưu lịch sử".' });
    return;
  }
  historyEl.innerHTML = `
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Tên bài tính</th><th>Cỡ mẫu</th><th>x̄</th><th>s</th><th>Khoảng tin cậy</th><th>Thời gian</th><th></th></tr></thead>
      <tbody>
        ${statCalcs.map((c) => `
          <tr>
            <td><strong>${escapeHtml(c.datasetName || 'Tính toán')}</strong></td>
            <td class="mono">${(c.values || []).length}</td>
            <td class="mono">${c.mean}</td>
            <td class="mono">${c.std}</td>
            <td class="mono">${c.ciLower !== undefined ? `(${c.ciLower}; ${c.ciUpper})` : `${(c.ciLevel || 0.95) * 100}%`}</td>
            <td class="text-xs">${formatDateTime(c.createdAt)}</td>
            <td><button type="button" class="btn btn-ghost btn-sm" data-del-h="${c.id}">Xóa</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table></div>
  `;
  historyEl.querySelectorAll('[data-del-h]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await api.remove('calculations', btn.dataset.delH);
      toast('Đã xóa bản ghi tính toán.', 'info');
      loadHistory();
    });
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  runCalculation();
});

presetSelect.addEventListener('change', () => {
  const ds = datasets.find((d) => String(d.id) === presetSelect.value);
  if (!ds) return;
  form.name.value = ds.name;
  form.values.value = (ds.values || []).join('; ');
  runCalculation();
});

saveBtn.addEventListener('click', async () => {
  const res = lastResult || runCalculation();
  if (!res) return;
  await api.create('calculations', {
    userId: session.id,
    type: 'stats',
    ...res,
    createdAt: new Date().toISOString()
  });
  toast('Đã lưu kết quả vào lịch sử!', 'success');
  loadHistory();
});

async function init() {
  datasets = (await api.list('datasets')).filter((d) => d.status !== 'archived');
  for (const ds of datasets) {
    const opt = document.createElement('option');
    opt.value = String(ds.id);
    opt.textContent = `${ds.name} (n=${ds.values.length})`;
    presetSelect.appendChild(opt);
  }
  for (let i = 0; i < 20; i++) {
    if (typeof window.renderMathInElement === 'function') break;
    await new Promise((r) => setTimeout(r, 50));
  }
  runCalculation();
  loadHistory();
}

init();
