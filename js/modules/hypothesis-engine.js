// Engine thuần giải & sinh 5 câu hỏi kiểm định giả thuyết (không đụng DOM, chạy được cả Node.js và trình duyệt)
import { normalCdf, normalInv, tCdf, tInv } from './distribution.js';
import { mulberry32, shuffle } from '../games/rng.js';

export const TEST_TYPES = {
  mean_z: {
    label: '1 trung bình (Z — biết σ hoặc n ≥ 30)',
    shortLabel: '1 TB (Z)',
    paramSymbol: '\\mu',
    lessonId: 11,
    sectionKey: '11.2',
    fields: [
      { key: 'mu0', label: 'Giả thuyết μ₀', step: '0.01', default: 100 },
      { key: 'mean', label: 'Trung bình mẫu x̄', step: '0.01', default: 103 },
      { key: 'sd', label: 'Độ lệch chuẩn σ (hoặc s)', step: '0.01', default: 10 },
      { key: 'n', label: 'Cỡ mẫu n', step: '1', default: 36 }
    ]
  },
  mean_t: {
    label: '1 trung bình (Student t — chưa biết σ, n < 30)',
    shortLabel: '1 TB (t)',
    paramSymbol: '\\mu',
    lessonId: 11,
    sectionKey: '11.2',
    fields: [
      { key: 'mu0', label: 'Giả thuyết μ₀', step: '0.01', default: 20 },
      { key: 'mean', label: 'Trung bình mẫu x̄', step: '0.01', default: 22.5 },
      { key: 'sd', label: 'Độ lệch chuẩn mẫu s', step: '0.01', default: 4 },
      { key: 'n', label: 'Cỡ mẫu n (< 30)', step: '1', default: 16 }
    ]
  },
  prop_1: {
    label: '1 tỷ lệ (Z — cỡ mẫu lớn)',
    shortLabel: '1 Tỷ lệ (Z)',
    paramSymbol: 'p',
    lessonId: 12,
    sectionKey: '12.1',
    fields: [
      { key: 'p0', label: 'Tỷ lệ giả thuyết p₀ (0 < p₀ < 1)', step: '0.001', default: 0.6 },
      { key: 'x', label: 'Số phần tử thành công x', step: '1', default: 70 },
      { key: 'n', label: 'Cỡ mẫu n', step: '1', default: 100 }
    ]
  },
  mean_diff_z: {
    label: 'Hiệu 2 trung bình (Z — biết σ₁, σ₂)',
    shortLabel: '2 TB (Z)',
    paramSymbol: '\\mu_1 - \\mu_2',
    lessonId: 11,
    sectionKey: '11.3',
    fields: [
      { key: 'd0', label: 'Hiệu giả thuyết d₀', step: '0.01', default: 0 },
      { key: 'mean1', label: 'Trung bình mẫu 1 (x̄₁)', step: '0.01', default: 80 },
      { key: 'sd1', label: 'Độ lệch chuẩn σ₁', step: '0.01', default: 5 },
      { key: 'n1', label: 'Cỡ mẫu n₁', step: '1', default: 25 },
      { key: 'mean2', label: 'Trung bình mẫu 2 (x̄₂)', step: '0.01', default: 75 },
      { key: 'sd2', label: 'Độ lệch chuẩn σ₂', step: '0.01', default: 3 },
      { key: 'n2', label: 'Cỡ mẫu n₂', step: '1', default: 6 }
    ]
  },
  mean_diff_t_pooled: {
    label: 'Hiệu 2 trung bình (Student t gộp — σ₁ = σ₂ chưa biết)',
    shortLabel: '2 TB (t gộp)',
    paramSymbol: '\\mu_1 - \\mu_2',
    lessonId: 11,
    sectionKey: '11.3',
    fields: [
      { key: 'd0', label: 'Hiệu giả thuyết d₀', step: '0.01', default: 0 },
      { key: 'mean1', label: 'Trung bình mẫu 1 (x̄₁)', step: '0.01', default: 84 },
      { key: 'sd1', label: 'Độ lệch chuẩn mẫu s₁', step: '0.01', default: 4 },
      { key: 'n1', label: 'Cỡ mẫu n₁', step: '1', default: 12 },
      { key: 'mean2', label: 'Trung bình mẫu 2 (x̄₂)', step: '0.01', default: 81 },
      { key: 'sd2', label: 'Độ lệch chuẩn mẫu s₂', step: '0.01', default: 5 },
      { key: 'n2', label: 'Cỡ mẫu n₂', step: '1', default: 10 }
    ]
  },
  prop_diff: {
    label: 'Hiệu 2 tỷ lệ (Z — cỡ mẫu lớn)',
    shortLabel: '2 Tỷ lệ (Z)',
    paramSymbol: 'p_1 - p_2',
    lessonId: 12,
    sectionKey: '12.2',
    fields: [
      { key: 'x1', label: 'Số thành công mẫu 1 (x₁)', step: '1', default: 120 },
      { key: 'n1', label: 'Cỡ mẫu n₁', step: '1', default: 200 },
      { key: 'x2', label: 'Số thành công mẫu 2 (x₂)', step: '1', default: 240 },
      { key: 'n2', label: 'Cỡ mẫu n₂', step: '1', default: 500 }
    ]
  }
};

function fmt(num, digits = 3) {
  return Number(num).toFixed(digits);
}

export function solveTest(ex) {
  const { testType, alpha = 0.05, tail = 'two', params = {} } = ex;
  const meta = TEST_TYPES[testType];
  if (!meta) throw new Error(`Loại kiểm định không hỗ trợ: ${testType}`);

  let statSymbol = 'z';
  let df = null;
  let statistic = 0;
  let theta0 = 0;
  let formulaStep = '';

  if (testType === 'mean_z') {
    const { mu0, mean, sd, n } = params;
    theta0 = mu0;
    statistic = (mean - mu0) / (sd / Math.sqrt(n));
    formulaStep = `$z = \\frac{${mean} - ${mu0}}{${sd} / \\sqrt{${n}}} = ${fmt(statistic, 3)}$`;
  } else if (testType === 'mean_t') {
    const { mu0, mean, sd, n } = params;
    theta0 = mu0;
    statSymbol = 't';
    df = n - 1;
    statistic = (mean - mu0) / (sd / Math.sqrt(n));
    formulaStep = `$t = \\frac{${mean} - ${mu0}}{${sd} / \\sqrt{${n}}} = ${fmt(statistic, 3)}$ (với $df = ${df}$)`;
  } else if (testType === 'prop_1') {
    const { p0, x, n } = params;
    theta0 = p0;
    const phat = x / n;
    statistic = (phat - p0) / Math.sqrt((p0 * (1 - p0)) / n);
    formulaStep = `$\\hat{p} = \\frac{${x}}{${n}} = ${fmt(phat, 4)} \\Rightarrow z = \\frac{${fmt(phat, 4)} - ${p0}}{\\sqrt{${p0}(1-${p0})/${n}}} = ${fmt(statistic, 3)}$`;
  } else if (testType === 'mean_diff_z') {
    const { d0 = 0, mean1, sd1, n1, mean2, sd2, n2 } = params;
    theta0 = d0;
    const se = Math.sqrt((sd1 * sd1) / n1 + (sd2 * sd2) / n2);
    statistic = ((mean1 - mean2) - d0) / se;
    formulaStep = `$z = \\frac{(${mean1} - ${mean2}) - ${d0}}{\\sqrt{${sd1}^2/${n1} + ${sd2}^2/${n2}}} = ${fmt(statistic, 3)}$`;
  } else if (testType === 'mean_diff_t_pooled') {
    const { d0 = 0, mean1, sd1, n1, mean2, sd2, n2 } = params;
    theta0 = d0;
    statSymbol = 't';
    df = n1 + n2 - 2;
    const sp = Math.sqrt(((n1 - 1) * sd1 * sd1 + (n2 - 1) * sd2 * sd2) / df);
    const se = sp * Math.sqrt(1 / n1 + 1 / n2);
    statistic = ((mean1 - mean2) - d0) / se;
    formulaStep = `$s_p = ${fmt(sp, 3)} \\Rightarrow t = \\frac{(${mean1} - ${mean2}) - ${d0}}{${fmt(sp, 3)}\\sqrt{1/${n1} + 1/${n2}}} = ${fmt(statistic, 3)}$ (với $df = ${df}$)`;
  } else if (testType === 'prop_diff') {
    const { x1, n1, x2, n2 } = params;
    theta0 = 0;
    const p1 = x1 / n1;
    const p2 = x2 / n2;
    const pPool = (x1 + x2) / (n1 + n2);
    const se = Math.sqrt(pPool * (1 - pPool) * (1 / n1 + 1 / n2));
    statistic = (p1 - p2) / se;
    formulaStep = `$\\hat{p}_1 = ${fmt(p1, 4)},\\; \\hat{p}_2 = ${fmt(p2, 4)},\\; \\hat{p} = ${fmt(pPool, 4)} \\Rightarrow z = \\frac{${fmt(p1, 4)} - ${fmt(p2, 4)}}{${fmt(se, 4)}} = ${fmt(statistic, 3)}$`;
  }

  const cdf = (v) => (statSymbol === 't' ? tCdf(v, df) : normalCdf(v, 0, 1));
  const inv = (p) => (statSymbol === 't' ? tInv(p, df) : normalInv(p));

  const cTwo = inv(1 - alpha / 2);
  const cOne = inv(1 - alpha);

  let critical = 0;
  let pValue = 0;
  let reject = false;
  let h1Op = '\\ne';
  let regionLatex = '';

  if (tail === 'right') {
    h1Op = '>';
    critical = cOne;
    pValue = 1 - cdf(statistic);
    reject = statistic > critical;
    regionLatex = `${statSymbol} > ${fmt(critical, 3)}`;
  } else if (tail === 'left') {
    h1Op = '<';
    critical = -cOne;
    pValue = cdf(statistic);
    reject = statistic < critical;
    regionLatex = `${statSymbol} < ${fmt(critical, 3)}`;
  } else {
    h1Op = '\\ne';
    critical = cTwo;
    pValue = 2 * (1 - cdf(Math.abs(statistic)));
    reject = Math.abs(statistic) > critical;
    regionLatex = `|${statSymbol}| > ${fmt(critical, 3)}`;
  }

  const h0Latex = `H_0: ${meta.paramSymbol} = ${theta0}`;
  const h1Latex = `H_1: ${meta.paramSymbol} ${h1Op} ${theta0}`;

  const steps = [
    `**Bước 1 (Đặt giả thuyết):** $${h0Latex}$ đối đầu với $${h1Latex}$.`,
    `**Bước 2 (Chọn tiêu chuẩn kiểm định):** ${statSymbol === 't' ? `Dùng tiêu chuẩn Student $T$ với bậc tự do $df = ${df}$ (Bảng A.4).` : 'Dùng tiêu chuẩn chuẩn tắc $Z$ (Bảng A.3).'}`,
    `**Bước 3 (Tính giá trị quan sát):** ${formulaStep}.`,
    `**Bước 4 (Miền bác bỏ & p-value ở $\\alpha = ${alpha}$):** Miền bác bỏ $D$: $${regionLatex}$; $p\\text{-value} \\approx ${fmt(pValue, 4)}$.`,
    `**Bước 5 (Kết luận):** ${reject ? `Vì giá trị quan sát rơi vào miền bác bỏ ($p\\text{-value} = ${fmt(pValue, 4)} < ${alpha}$) nên **Bác bỏ $H_0$**, có đủ bằng chứng ủng hộ $H_1$.` : `Vì giá trị quan sát không rơi vào miền bác bỏ ($p\\text{-value} = ${fmt(pValue, 4)} \\ge ${alpha}$) nên **Chưa đủ cơ sở bác bỏ $H_0$**.`}`
  ];

  return {
    statSymbol,
    df,
    theta0,
    statistic,
    critical,
    cTwo,
    cOne,
    pValue,
    reject,
    h0Latex,
    h1Latex,
    regionLatex,
    steps
  };
}

// Sinh 5 câu hỏi tương ứng 5 bước kiểm định (xáo thứ tự ổn định bằng mulberry32 theo id bài & số bước)
export function buildStepQuestions(ex, sol = solveTest(ex)) {
  const meta = TEST_TYPES[ex.testType];
  const letters = ['A', 'B', 'C', 'D'];

  const makeMcq = (step, prompt, rawChoices, correctIndex, explain) => {
    const tagged = rawChoices.map((text, i) => ({ text, isCorrect: i === correctIndex }));
    const shuffled = shuffle(tagged, mulberry32(`ht-${ex.id}-${step}`));
    const options = shuffled.map((item, idx) => ({ id: letters[idx], text: item.text }));
    const answer = letters[shuffled.findIndex((item) => item.isCorrect)];
    return { step, kind: 'mcq', prompt, options, answer, explain };
  };

  // Bước 1: Đặt đối thuyết H1
  const sym = meta.paramSymbol;
  const t0 = sol.theta0;
  const h1Choices = [
    `$H_1: ${sym} \\ne ${t0}$`,
    `$H_1: ${sym} > ${t0}$`,
    `$H_1: ${sym} < ${t0}$`,
    `$H_1: ${sym} = ${t0}$`
  ];
  const h1CorrectIdx = ex.tail === 'right' ? 1 : ex.tail === 'left' ? 2 : 0;
  const q1 = makeMcq(
    1,
    'Bước 1: Dựa vào câu hỏi trong đề bài, chọn **đối thuyết $H_1$** phù hợp:',
    h1Choices,
    h1CorrectIdx,
    `Cặp giả thuyết đúng là $${sol.h0Latex}$ và $${sol.h1Latex}$ (lưu ý $H_1$ không bao giờ chứa dấu $=$).`
  );

  // Bước 2: Chọn tiêu chuẩn kiểm định
  const kRef = sol.df ?? (ex.params.n ? ex.params.n - 1 : (ex.params.n1 || 10) + (ex.params.n2 || 10) - 2);
  const kSafe = Math.max(2, kRef);
  const stdPool = [
    'Chuẩn tắc $Z$ (tra Bảng A.3)',
    `Student $T$ với bậc tự do $df = ${kSafe}$ (tra Bảng A.4)`,
    `Student $T$ với bậc tự do $df = ${kSafe + 1}$ (tra Bảng A.4)`,
    `Student $T$ với bậc tự do $df = ${kSafe - 1}$ (tra Bảng A.4)`
  ];
  const stdCorrectIdx = sol.statSymbol === 'z' ? 0 : 1;
  const q2 = makeMcq(
    2,
    'Bước 2: Chọn **tiêu chuẩn kiểm định** và bảng tra đúng cho bài toán này:',
    stdPool,
    stdCorrectIdx,
    sol.steps[1]
  );

  // Bước 3: Nhập giá trị thống kê quan sát (sai số cho phép +-0.01 sau làm tròn 2 chữ số)
  const q3 = {
    step: 3,
    kind: 'number',
    prompt: `Bước 3: Tính giá trị thống kê quan sát **$${sol.statSymbol}$** từ số liệu mẫu (nhập số thập phân, chấp nhận sai lệch $\\pm 0,01$):`,
    answer: Number(sol.statistic.toFixed(3)),
    tolerance: 0.01,
    explain: sol.steps[2]
  };

  // Bước 4: Xác định miền bác bỏ D
  const s = sol.statSymbol;
  const c2 = fmt(sol.cTwo, 3);
  const c1 = fmt(sol.cOne, 3);
  let regChoices;
  if (ex.tail === 'right') {
    regChoices = [
      `$${s} > ${c1}$`,
      `$${s} > ${c2}$`,
      `$|${s}| > ${c1}$`,
      `$${s} < -${c1}$`
    ];
  } else if (ex.tail === 'left') {
    regChoices = [
      `$${s} < -${c1}$`,
      `$${s} < -${c2}$`,
      `$|${s}| > ${c1}$`,
      `$${s} > ${c1}$`
    ];
  } else {
    regChoices = [
      `$|${s}| > ${c2}$`,
      `$|${s}| > ${c1}$`,
      `$${s} > ${c2}$`,
      `$${s} < -${c2}$`
    ];
  }
  const q4 = makeMcq(
    4,
    `Bước 4: Với mức ý nghĩa $\\alpha = ${ex.alpha}$, chọn **miền bác bỏ $D$** đúng:`,
    regChoices,
    0,
    sol.steps[3]
  );

  // Bước 5: Kết luận
  const concChoices = [
    'Bác bỏ $H_0$, có đủ bằng chứng thống kê ủng hộ $H_1$',
    'Chưa đủ cơ sở bác bỏ $H_0$ ở mức ý nghĩa đã cho',
    'Khẳng định $H_0$ đúng chắc chắn $100\\%$',
    'Bác bỏ $H_1$ vì giá trị quan sát nhỏ hơn mức ý nghĩa $\\alpha$'
  ];
  const concCorrectIdx = sol.reject ? 0 : 1;
  const q5 = makeMcq(
    5,
    'Bước 5: Đối chiếu giá trị quan sát với miền bác bỏ, đưa ra **kết luận** đúng:',
    concChoices,
    concCorrectIdx,
    sol.steps[4]
  );

  return [q1, q2, q3, q4, q5];
}

export function gradeStep(question, rawAnswer) {
  if (question.kind === 'number') {
    const cleaned = String(rawAnswer ?? '').trim().replace(',', '.');
    const num = Number(cleaned);
    if (cleaned === '' || !Number.isFinite(num)) {
      return { correct: false, normalized: null };
    }
    const rInput = Math.round(num * 100) / 100;
    const rTarget = Math.round(Number(question.answer) * 100) / 100;
    const tol = question.tolerance ?? 0.01;
    return {
      correct: Math.abs(rInput - rTarget) <= tol + 1e-9,
      normalized: num
    };
  }

  const norm = String(rawAnswer ?? '').trim().toUpperCase();
  return {
    correct: norm === String(question.answer).toUpperCase(),
    normalized: norm
  };
}
