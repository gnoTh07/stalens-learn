// Module vẽ biểu đồ SVG thuần (Bar chart / Histogram) dùng cho Mini Game, Dashboard & Phân tích lớp
import { escapeHtml } from '../ui.js';

export function renderBarChartSvg({ labels = [], counts = [], height = 180, color = 'var(--accent-primary)', showPercent = false } = {}) {
  if (!labels.length) return '<p class="text-sm text-muted">Chưa có dữ liệu biểu đồ.</p>';
  const width = Math.max(360, labels.length * 64);
  const padTop = 26;
  const padBottom = 34;
  const padSide = 16;
  const plotH = height - padTop - padBottom;
  const maxVal = Math.max(1, ...counts);
  const total = counts.reduce((a, b) => a + b, 0) || 1;
  const slotW = (width - padSide * 2) / labels.length;
  const barW = Math.min(44, slotW * 0.68);

  const bars = labels.map((label, i) => {
    const val = counts[i] || 0;
    const bh = Math.max(2, (val / maxVal) * plotH);
    const x = padSide + i * slotW + (slotW - barW) / 2;
    const y = padTop + (plotH - bh);
    const cx = x + barW / 2;
    const valLabel = showPercent ? `${((val / total) * 100).toFixed(0)}%` : String(val);
    const shortLbl = label.length > 10 ? label.slice(0, 9) + '…' : label;

    return `
      <g>
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="5" fill="${color}" opacity="0.9"></rect>
        <text x="${cx.toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--text-primary)">${escapeHtml(valLabel)}</text>
        <text x="${cx.toFixed(1)}" y="${(height - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="var(--text-secondary)">${escapeHtml(shortLbl)}</text>
      </g>
    `;
  }).join('');

  return `
    <svg class="svg-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Biểu đồ tần suất">
      <line x1="${padSide}" y1="${padTop + plotH}" x2="${width - padSide}" y2="${padTop + plotH}" stroke="var(--border-strong)" stroke-width="1"></line>
      ${bars}
    </svg>
  `;
}
