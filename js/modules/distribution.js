// Module toán học & vẽ SVG cho 4 phân phối xác suất: Chuẩn, Nhị thức, Poisson, Student + Chi-square
// Tính trực tiếp bằng công thức số học (không cần thư viện ngoài, không gõ tay bảng số)

// Xấp xỉ Lanczos cho log(Gamma(z))
export function logGamma(z) {
  const g = 7;
  const p = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7
  ];
  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  let x = p[0];
  const zm1 = z - 1;
  for (let i = 1; i < g + 2; i++) {
    x += p[i] / (zm1 + i);
  }
  const t = zm1 + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm1 + 0.5) * Math.log(t) - t + Math.log(x);
}

// Xấp xỉ Abramowitz & Stegun (7.1.26) cho erf(x)
export function erf(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return sign * y;
}

export function normalPdf(x, mu = 0, sigma = 1) {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

export function normalCdf(x, mu = 0, sigma = 1) {
  return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));
}

export function binomialPmf(k, n, p) {
  if (k < 0 || k > n || !Number.isInteger(k)) return 0;
  if (p <= 0) return k === 0 ? 1 : 0;
  if (p >= 1) return k === n ? 1 : 0;
  const logComb = logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  return Math.exp(logComb + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

export function poissonPmf(k, lambda) {
  if (k < 0 || !Number.isInteger(k) || lambda <= 0) return 0;
  return Math.exp(k * Math.log(lambda) - lambda - logGamma(k + 1));
}

export function studentPdf(x, df) {
  const logC = logGamma((df + 1) / 2) - logGamma(df / 2) - 0.5 * Math.log(df * Math.PI);
  return Math.exp(logC - ((df + 1) / 2) * Math.log(1 + (x * x) / df));
}

// Tích phân số Simpson trên [0, |x|] để tính CDF phân phối Student chính xác
export function tCdf(x, df) {
  if (x === 0) return 0.5;
  const ax = Math.abs(x);
  const steps = Math.max(120, Math.min(800, Math.ceil(ax * 60) * 2));
  const h = ax / steps;
  let sum = studentPdf(0, df) + studentPdf(ax, df);
  for (let i = 1; i < steps; i++) {
    sum += (i % 2 === 0 ? 2 : 4) * studentPdf(i * h, df);
  }
  const area = Math.min(0.5, (sum * h) / 3);
  return x > 0 ? 0.5 + area : 0.5 - area;
}

// Hàm gamma chính quy hóa dưới P(a, x) để tính CDF của phân phối Chi-square
function regularizedGammaP(a, x) {
  if (x <= 0) return 0;
  if (x < a + 1) {
    // Khai triển chuỗi
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n <= 200; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 1e-10) break;
    }
    return Math.min(1, sum * Math.exp(-x + a * Math.log(x) - logGamma(a)));
  }
  // Phân số liên tục Lentz cho Q(a, x) = 1 - P(a, x)
  let b = x + 1 - a;
  let c = 1e30;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= 200; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    c = b + an / c;
    if (Math.abs(c) < 1e-30) c = 1e-30;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-10) break;
  }
  const q = Math.exp(-x + a * Math.log(x) - logGamma(a)) * h;
  return Math.max(0, Math.min(1, 1 - q));
}

export function chiSquareCdf(x, df) {
  if (x <= 0) return 0;
  return regularizedGammaP(df / 2, x / 2);
}

// Tìm phân vị ngược bằng phương pháp chia đôi (bisection)
export function inverseCdf(cdfFn, p, low = -100, high = 100) {
  let lo = low;
  let hi = high;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (cdfFn(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export function normalInv(p) {
  return inverseCdf((x) => normalCdf(x, 0, 1), p, -10, 10);
}

export function tInv(p, df) {
  return inverseCdf((x) => tCdf(x, df), p, -60, 60);
}

export function chiSquareInv(p, df) {
  return inverseCdf((x) => chiSquareCdf(x, df), p, 0, Math.max(80, df * 6));
}

// Vẽ biểu đồ SVG phân phối (liên tục: đường cong + tô diện tích [a, b]; rời rạc: cột PMF + tô cột trong [a, b])
export function renderDistributionSvg({ type = 'normal', params = {}, a = -1, b = 1 } = {}) {
  const W = 640;
  const H = 280;
  const padL = 44;
  const padR = 20;
  const padT = 20;
  const padB = 36;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);

  if (type === 'binomial' || type === 'poisson') {
    const n = type === 'binomial' ? Math.max(1, Math.round(params.n ?? 10)) : Math.max(10, Math.ceil((params.lambda ?? 3) * 3 + 6));
    const p = params.p ?? 0.5;
    const lambda = params.lambda ?? 3;
    const ks = Array.from({ length: n + 1 }, (_, k) => k);
    const probs = ks.map((k) => (type === 'binomial' ? binomialPmf(k, n, p) : poissonPmf(k, lambda)));
    const maxP = Math.max(0.05, ...probs);
    const slotW = plotW / ks.length;
    const barW = Math.max(4, Math.min(28, slotW * 0.72));

    let probInRange = 0;
    const bars = ks.map((k, i) => {
      const inRange = k >= Math.ceil(lo) && k <= Math.floor(hi);
      if (inRange) probInRange += probs[i];
      const bh = (probs[i] / maxP) * plotH;
      const x = padL + i * slotW + (slotW - barW) / 2;
      const y = padT + (plotH - bh);
      const showLabel = ks.length <= 16 || i % Math.ceil(ks.length / 12) === 0;
      return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="3"
          fill="${inRange ? 'var(--accent-game)' : 'var(--accent-primary)'}" opacity="${inRange ? '0.92' : '0.45'}"></rect>
        ${showLabel ? `<text x="${(x + barW / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--text-secondary)">${k}</text>` : ''}
      `;
    }).join('');

    const svg = `
      <svg class="dist-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ phân phối rời rạc">
        <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1.2"></line>
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1.2"></line>
        ${bars}
      </svg>
    `;
    return { svg, probability: Math.min(1, Math.max(0, probInRange)) };
  }

  // Phân phối liên tục: Chuẩn hoặc Student
  const isNormal = type === 'normal';
  const mu = isNormal ? (params.mu ?? 0) : 0;
  const sigma = isNormal ? Math.max(0.1, params.sigma ?? 1) : 1;
  const df = Math.max(1, Math.round(params.df ?? 8));

  const xMin = isNormal ? mu - 4 * sigma : -4.5;
  const xMax = isNormal ? mu + 4 * sigma : 4.5;
  const pdf = (x) => (isNormal ? normalPdf(x, mu, sigma) : studentPdf(x, df));
  const cdf = (x) => (isNormal ? normalCdf(x, mu, sigma) : tCdf(x, df));

  const samples = 160;
  const pts = [];
  let maxY = 0.01;
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    const y = pdf(x);
    if (y > maxY) maxY = y;
    pts.push({ x, y });
  }

  const mapX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y) => padT + plotH - (y / (maxY * 1.08)) * plotH;

  const linePath = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${mapX(pt.x).toFixed(1)},${mapY(pt.y).toFixed(1)}`).join(' ');

  // Tạo vùng tô màu cho [lo, hi]
  const shadeLo = Math.max(xMin, lo);
  const shadeHi = Math.min(xMax, hi);
  let areaPath = '';
  if (shadeHi > shadeLo) {
    const shadePts = [];
    const sSteps = 80;
    for (let i = 0; i <= sSteps; i++) {
      const x = shadeLo + ((shadeHi - shadeLo) * i) / sSteps;
      shadePts.push(`${mapX(x).toFixed(1)},${mapY(pdf(x)).toFixed(1)}`);
    }
    areaPath = `M${mapX(shadeLo).toFixed(1)},${(padT + plotH).toFixed(1)} L${shadePts.join(' L')} L${mapX(shadeHi).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
  }

  // Nhãn trục Ox (5 mốc)
  const ticks = Array.from({ length: 5 }, (_, i) => {
    const xv = xMin + ((xMax - xMin) * i) / 4;
    return `<text x="${mapX(xv).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--text-secondary)">${xv.toFixed(1)}</text>`;
  }).join('');

  const probability = Math.max(0, Math.min(1, cdf(hi) - cdf(lo)));
  const svg = `
    <svg class="dist-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ đường cong phân phối">
      ${areaPath ? `<path d="${areaPath}" fill="var(--accent-game)" opacity="0.35"></path>` : ''}
      <path d="${linePath}" fill="none" stroke="var(--accent-primary)" stroke-width="2.5"></path>
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1.2"></line>
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1.2"></line>
      ${ticks}
    </svg>
  `;
  return { svg, probability };
}
