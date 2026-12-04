// Module Máy tính thống kê & Kiểm định giả thuyết 5 bước (trả kèm mảng bước giải LaTeX)
import { normalCdf, normalInv, tCdf, tInv } from './distribution.js';

// Parse chuỗi số liệu: hỗ trợ phân cách bằng dấu chấm phẩy, khoảng trắng, xuống dòng, hoặc dấu phẩy tiếng Anh/Việt
export function parseNumbers(rawText) {
  const cleaned = String(rawText || '').trim();
  if (!cleaned) return [];
  // Nếu chứa dấu ; hoặc xuống dòng thì coi dấu , là dấu thập phân VN
  const hasSemiOrNewline = /[;\n]/.test(cleaned);
  const tokens = hasSemiOrNewline
    ? cleaned.split(/[;\s]+/).map((t) => t.replace(',', '.'))
    : cleaned.split(/[\s,;]+/);

  return tokens
    .map((t) => Number(t.trim()))
    .filter((n) => Number.isFinite(n));
}

export function describe(values) {
  if (!values || values.length === 0) throw new Error('Bộ số liệu rỗng.');
  const n = values.length;
  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const sumSqDiff = values.reduce((acc, x) => acc + (x - mean) ** 2, 0);
  const variance = n > 1 ? sumSqDiff / (n - 1) : 0;
  const std = Math.sqrt(variance);
  const median = n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;

  const steps = [
    `Cỡ mẫu $n = ${n}$, tổng $\\sum x_i = ${sum.toFixed(4)}$.`,
    `Trung bình mẫu: $\\overline{x} = \\frac{${sum.toFixed(4)}}{${n}} = ${mean.toFixed(4)}$.`,
    n > 1
      ? `Phương sai mẫu: $s^2 = \\frac{1}{n-1}\\sum (x_i - \\overline{x})^2 = \\frac{${sumSqDiff.toFixed(4)}}{${n - 1}} = ${variance.toFixed(4)}$.`
      : `Cỡ mẫu $n = 1$ nên chưa tính được phương sai mẫu.`,
    `Độ lệch chuẩn mẫu: $s = \\sqrt{s^2} = ${std.toFixed(4)}$.`
  ];

  return {
    n,
    sum,
    mean,
    variance,
    std,
    min: sorted[0],
    max: sorted[n - 1],
    median,
    steps
  };
}

// Khoảng tin cậy cho kỳ vọng theo đúng quy tắc Bài 9
export function confidenceInterval({ mean, sd, n, level = 0.95, sigmaKnown = false }) {
  const alpha = 1 - level;
  const useT = !sigmaKnown && n < 30;
  const df = n - 1;
  const crit = useT ? tInv(1 - alpha / 2, df) : normalInv(1 - alpha / 2);
  const se = sd / Math.sqrt(n);
  const margin = crit * se;
  const lower = mean - margin;
  const upper = mean + margin;
  const critLabel = useT ? `t_{${(alpha / 2).toFixed(3)};\\,${df}}` : `z_{${(alpha / 2).toFixed(3)}}`;

  const steps = [
    `Độ tin cậy ${(level * 100).toFixed(0)}% $\\Rightarrow \\alpha = ${alpha.toFixed(3)}$, $\\alpha/2 = ${(alpha / 2).toFixed(3)}$.`,
    useT
      ? `Vì chưa biết $\\sigma$ và $n = ${n} < 30$ nên dùng phân phối Student với $df = ${df} \\Rightarrow ${critLabel} \\approx ${crit.toFixed(4)}$.`
      : `Dùng phân phối chuẩn tắc $\\Rightarrow ${critLabel} \\approx ${crit.toFixed(4)}$.`,
    `Sai số chuẩn: $SE = \\frac{${sd.toFixed(4)}}{\\sqrt{${n}}} = ${se.toFixed(4)}$; Sai số biên $\\varepsilon = ${crit.toFixed(4)} \\times ${se.toFixed(4)} = ${margin.toFixed(4)}$.`,
    `Khoảng tin cậy ${(level * 100).toFixed(0)}%: $(${lower.toFixed(4)} \\; ; \\; ${upper.toFixed(4)})$.`
  ];

  return { lower, upper, margin, crit, se, useT, df, steps };
}

// Quy trình 5 bước kiểm định giả thuyết cho 1 trung bình (chuẩn Bài 11)
export function oneSampleTest({ mu0, mean, sd, n, alpha = 0.05, tail = 'two', sigmaKnown = true }) {
  const useT = !sigmaKnown && n < 30;
  const df = n - 1;
  const se = sd / Math.sqrt(n);
  const stat = (mean - mu0) / se;
  const statSymbol = useT ? 't' : 'z';

  const cdf = (x) => (useT ? tCdf(x, df) : normalCdf(x, 0, 1));
  const inv = (p) => (useT ? tInv(p, df) : normalInv(p));

  let pValue = 0;
  let critical = 0;
  let reject = false;
  let h1Text = '';
  let regionText = '';

  if (tail === 'right') {
    h1Text = `H_1: \\mu > ${mu0}`;
    critical = inv(1 - alpha);
    pValue = 1 - cdf(stat);
    reject = stat > critical;
    regionText = `${statSymbol} > ${critical.toFixed(4)}`;
  } else if (tail === 'left') {
    h1Text = `H_1: \\mu < ${mu0}`;
    critical = inv(alpha);
    pValue = cdf(stat);
    reject = stat < critical;
    regionText = `${statSymbol} < ${critical.toFixed(4)}`;
  } else {
    h1Text = `H_1: \\mu \\ne ${mu0}`;
    critical = inv(1 - alpha / 2);
    pValue = 2 * (1 - cdf(Math.abs(stat)));
    reject = Math.abs(stat) > critical;
    regionText = `|${statSymbol}| > ${critical.toFixed(4)}`;
  }

  const steps = [
    `**Bước 1 (Đặt giả thuyết):** $H_0: \\mu = ${mu0}$ đối đầu với $${h1Text}$.`,
    `**Bước 2 (Chọn tiêu chuẩn & mức ý nghĩa):** $\\alpha = ${alpha}$. ${useT ? `Chưa biết $\\sigma$ và $n=${n}<30$ dùng Student $t(${df})$.` : 'Dùng tiêu chuẩn chuẩn tắc $Z$.'} Miền bác bỏ $D$: $${regionText}$.`,
    `**Bước 3 (Tính giá trị thống kê):** $${statSymbol}_{\\text{qs}} = \\frac{${mean} - ${mu0}}{${sd} / \\sqrt{${n}}} = ${stat.toFixed(4)}$.`,
    `**Bước 4 (So sánh & p-value):** $p\\text{-value} \\approx ${pValue.toFixed(4)}$. Vì $${reject ? `${pValue.toFixed(4)} < ${alpha}` : `${pValue.toFixed(4)} \\ge ${alpha}`}$ nên giá trị quan sát ${reject ? 'rơi vào' : 'không rơi vào'} miền bác bỏ.`,
    `**Bước 5 (Kết luận):** ${reject ? `Bác bỏ $H_0$ ở mức ý nghĩa $\\alpha = ${alpha}$. Có đủ bằng chứng thống kê ủng hộ $H_1$.` : `Chưa đủ cơ sở bác bỏ $H_0$ ở mức ý nghĩa $\\alpha = ${alpha}$.`}`
  ];

  return {
    useT,
    df,
    statistic: stat,
    critical,
    pValue,
    reject,
    decision: reject ? 'reject_h0' : 'keep_h0',
    steps
  };
}
