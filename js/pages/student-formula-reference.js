// Flashcard 20 công thức XSTK + Bảng tra Z, Student t và Chi-square tính trực tiếp bằng distribution.js
import { normalCdf, tInv, chiSquareInv } from '../modules/distribution.js';
import { escapeHtml } from '../ui.js';

const FORMULAS = [
  { lesson: 1, title: 'Xác suất cổ điển', formula: '$$P(A) = \\frac{|A|}{|\\Omega|}$$', tip: 'Số trường hợp thuận lợi chia tổng số trường hợp đồng khả năng.' },
  { lesson: 1, title: 'Tổ hợp (không thứ tự)', formula: '$$C_n^k = \\frac{n!}{k!(n-k)!}$$', tip: 'Dùng khi chọn nhóm không phân biệt vai trò.' },
  { lesson: 2, title: 'Quy tắc xác suất cộng', formula: '$$P(A \\cup B) = P(A) + P(B) - P(AB)$$', tip: 'Nhớ trừ phần giao để không đếm trùng!' },
  { lesson: 2, title: 'Xác suất có điều kiện', formula: '$$P(B|A) = \\frac{P(AB)}{P(A)}$$', tip: 'Thu hẹp không gian mẫu về đúng phần A đã xảy ra.' },
  { lesson: 2, title: 'Công thức xác suất đầy đủ', formula: '$$P(A) = \\sum_{i=1}^n P(B_i)P(A|B_i)$$', tip: 'Đi xuôi từ các nguyên nhân tới kết quả chung.' },
  { lesson: 2, title: 'Quy tắc Bayes', formula: '$$P(B_i|A) = \\frac{P(B_i)P(A|B_i)}{\\sum_j P(B_j)P(A|B_j)}$$', tip: 'Đi ngược: thấy hậu quả A → truy tìm nguyên nhân B_i.' },
  { lesson: 3, title: 'Hàm phân phối tích lũy', formula: '$$F(x) = P(X \\le x)$$', tip: 'Luôn không giảm, tiến về 0 ở -∞ và 1 ở +∞.' },
  { lesson: 4, title: 'Độc lập 2 BNN', formula: '$$f(x, y) = g(x) \\cdot h(y)$$', tip: 'Phân phối đồng thời tách thành tích 2 phân phối biên.' },
  { lesson: 5, title: 'Kỳ vọng tuyến tính', formula: '$$E(aX + b) = aE(X) + b$$', tip: 'Hằng số cộng giữ nguyên, hệ số nhân giữ nguyên.' },
  { lesson: 5, title: 'Phương sai & tính chất', formula: '$$D(X) = E(X^2) - [E(X)]^2, \\quad D(aX+b)=a^2D(X)$$', tip: 'Hằng số b biến mất, hệ số a bị bình phương!' },
  { lesson: 6, title: 'Hiệp phương sai & Tương quan', formula: '$$\\rho_{XY} = \\frac{E(XY) - E(X)E(Y)}{\\sigma_X \\sigma_Y}$$', tip: 'Luôn nằm trong đoạn [-1, 1].' },
  { lesson: 7, title: 'Phân phối Nhị thức B(n, p)', formula: '$$P(X=k)=C_n^k p^k(1-p)^{n-k}, \\; E=np, \\; D=npq$$', tip: 'n phép thử độc lập (có hoàn lại).' },
  { lesson: 7, title: 'Phân phối Siêu bội', formula: '$$P(X=x)=\\frac{C_k^x C_{N-k}^{n-x}}{C_N^n}$$', tip: 'Lấy mẫu KHÔNG hoàn lại từ tổng thể hữu hạn N.' },
  { lesson: 7, title: 'Chuẩn hóa phân phối Chuẩn', formula: '$$Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$$', tip: 'Đổi mọi biến chuẩn về N(0,1) để tra bảng A.3.' },
  { lesson: 8, title: 'Phương sai mẫu hiệu chỉnh', formula: '$$s^2 = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\overline{x})^2$$', tip: 'Chia cho n-1 để ước lượng không chệch cho σ².' },
  { lesson: 9, title: 'Khoảng tin cậy μ (biết σ hoặc n≥30)', formula: '$$\\overline{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$$', tip: 'Mẫu nhỏ n<30 chưa biết σ thì đổi z thành t(n-1).' },
  { lesson: 10, title: 'Khoảng tin cậy tỷ lệ (n≥30)', formula: '$$f \\pm z_{\\alpha/2}\\sqrt{\\frac{f(1-f)}{n}}$$', tip: 'Cỡ mẫu tối thiểu an toàn chọn p̂ = 0,5.' },
  { lesson: 11, title: 'Thống kê kiểm định 1 trung bình', formula: '$$z = \\frac{\\overline{x} - \\mu_0}{\\sigma / \\sqrt{n}}$$', tip: 'So sánh |z| với ngưỡng tới hạn hoặc p-value với α.' },
  { lesson: 12, title: 'Kiểm định 1 tỷ lệ', formula: '$$z = \\frac{f - p_0}{\\sqrt{p_0(1-p_0)/n}}$$', tip: 'Mẫu số dùng p₀ theo H₀ chứ không dùng f.' },
  { lesson: 13, title: 'Đường hồi quy OLS & Dự báo', formula: '$$\\hat{y} = a + bx, \\quad a = \\overline{y} - b\\overline{x}$$', tip: 'Luôn đi qua (x̄, ȳ); bậc tự do kiểm định là n - 2.' }
];

const gridEl = document.getElementById('flashcards-grid');
const filterSelect = document.getElementById('fc-lesson-filter');
const flippedSet = new Set();

for (let i = 1; i <= 14; i++) {
  const opt = document.createElement('option');
  opt.value = String(i);
  opt.textContent = `Bài ${i}`;
  filterSelect.appendChild(opt);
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

function renderFlashcards() {
  const lv = filterSelect.value;
  const list = lv === 'all' ? FORMULAS : FORMULAS.filter((f) => String(f.lesson) === lv);

  gridEl.innerHTML = list.map((f, idx) => {
    const key = `${f.lesson}-${idx}`;
    const flipped = flippedSet.has(key);
    return `
      <button type="button" class="flashcard ${flipped ? 'flipped' : ''}" data-fc-key="${key}">
        <div class="row-between">
          <span class="badge badge-primary">Bài ${f.lesson}</span>
          <span class="text-xs text-muted">${flipped ? 'Mặt sau (Công thức)' : 'Bấm để lật'}</span>
        </div>
        ${flipped
          ? `<div class="mt-2">${f.formula}<p class="text-xs text-muted mt-2">💡 ${escapeHtml(f.tip)}</p></div>`
          : `<h3 class="card-title mt-4">${escapeHtml(f.title)}</h3><p class="text-xs text-muted">Thử nhớ lại công thức trước khi bấm lật!</p>`}
      </button>
    `;
  }).join('');

  renderKaTeX(gridEl);
  gridEl.querySelectorAll('[data-fc-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.fcKey;
      if (flippedSet.has(k)) flippedSet.delete(k);
      else flippedSet.add(k);
      renderFlashcards();
    });
  });
}

function buildZTable() {
  const cols = Array.from({ length: 10 }, (_, c) => (c / 100).toFixed(2));
  const rows = [];
  for (let r = 0; r <= 30; r++) {
    const zBase = r / 10;
    const cells = cols.map((_, c) => `<td>${normalCdf(zBase + c / 100, 0, 1).toFixed(4)}</td>`).join('');
    rows.push(`<tr><th>${zBase.toFixed(1)}</th>${cells}</tr>`);
  }
  document.getElementById('z-table-wrap').innerHTML = `
    <table class="data-table z-table">
      <thead><tr><th>z</th>${cols.map((c) => `<th>+${c.slice(1)}</th>`).join('')}</tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table>
  `;
}

function buildTTable() {
  const alphas = [0.1, 0.05, 0.025, 0.01, 0.005];
  const rows = [];
  for (let df = 1; df <= 30; df++) {
    const cells = alphas.map((a) => `<td>${tInv(1 - a, df).toFixed(3)}</td>`).join('');
    rows.push(`<tr><th>${df}</th>${cells}</tr>`);
  }
  document.getElementById('t-table-wrap').innerHTML = `
    <table class="data-table z-table">
      <thead><tr><th>df \\ α</th>${alphas.map((a) => `<th>${a}</th>`).join('')}</tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table>
  `;
}

function buildChiTable() {
  const alphas = [0.1, 0.05, 0.025, 0.01, 0.005];
  const rows = [];
  for (let df = 1; df <= 20; df++) {
    const cells = alphas.map((a) => `<td>${chiSquareInv(1 - a, df).toFixed(3)}</td>`).join('');
    rows.push(`<tr><th>${df}</th>${cells}</tr>`);
  }
  document.getElementById('chi-table-wrap').innerHTML = `
    <table class="data-table z-table">
      <thead><tr><th>df \\ α</th>${alphas.map((a) => `<th>${a}</th>`).join('')}</tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table>
  `;
}

// Chuyển tab
document.querySelectorAll('[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('[data-tab]').forEach((b) => {
      const act = b.dataset.tab === target;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', String(act));
    });
    ['flashcards', 'ztable', 'ttable', 'chitable'].forEach((id) => {
      document.getElementById(`tab-${id}`).classList.toggle('hidden', id !== target);
    });
  });
});

filterSelect.addEventListener('change', renderFlashcards);

async function init() {
  for (let i = 0; i < 20; i++) {
    if (typeof window.renderMathInElement === 'function') break;
    await new Promise((r) => setTimeout(r, 50));
  }
  renderFlashcards();
  buildZTable();
  buildTTable();
  buildChiTable();
  renderKaTeX(document.getElementById('main-content'));
}

init();
