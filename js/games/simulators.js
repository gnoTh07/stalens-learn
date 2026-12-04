// Bộ mô phỏng Monte Carlo chạy thật trong trình duyệt (và Node.js khi verify-quiz)
// TUYỆT ĐỐI KHÔNG dùng eval/Function và KHÔNG fake kết quả theo đáp án.
import { mulberry32 } from './rng.js';

function randNormal(mu, sigma, rng) {
  // Biến đổi Box-Muller sinh biến chuẩn N(mu, sigma^2)
  let u1 = rng();
  let u2 = rng();
  if (u1 < 1e-12) u1 = 1e-12;
  const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  return mu + sigma * z0;
}

function randPoisson(lambda, rng) {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= rng();
  } while (p > L);
  return k - 1;
}

function compareOp(val, op, target) {
  switch (op) {
    case '==': return val === target;
    case '>=': return val >= target;
    case '<=': return val <= target;
    case '>': return val > target;
    case '<': return val < target;
    case 'between': return val >= target[0] && val <= target[1];
    default: return false;
  }
}

// Registry các hàm mô phỏng tùy biến cho các bài toán đặc thù trong 14 bài giảng
export const CUSTOM_SIMULATORS = {
  // Bài 2.4 Ví dụ 1: 3 máy sản xuất với sản lượng shares[] và tỷ lệ phế phẩm defectRates[] -> P(phế phẩm)
  factoryDefect(params, rng) {
    const { shares, defectRates } = params;
    const r = rng();
    let acc = 0;
    let machine = shares.length - 1;
    for (let i = 0; i < shares.length; i++) {
      acc += shares[i];
      if (r < acc) { machine = i; break; }
    }
    const isDefect = rng() < defectRates[machine];
    return { hit: isDefect, bucket: isDefect ? `Lỗi (M${machine + 1})` : `Đạt (M${machine + 1})` };
  },

  // Bài 2.4 Ví dụ 2 (Bayes): Cho biết sản phẩm bị lỗi -> P(do máy targetMachine)
  // Dùng rejection sampling: chỉ ghi nhận những phép thử có sản phẩm bị lỗi
  factoryDefectGivenMachine(params, rng) {
    const { shares, defectRates, targetIndex } = params;
    while (true) {
      const r = rng();
      let acc = 0;
      let machine = shares.length - 1;
      for (let i = 0; i < shares.length; i++) {
        acc += shares[i];
        if (r < acc) { machine = i; break; }
      }
      if (rng() < defectRates[machine]) {
        return { hit: machine === targetIndex, bucket: `Máy B${machine + 1}` };
      }
    }
  },

  // Bài 2.4 Ví dụ bổ sung (Bayes): 3 nhóm xạ thủ, bắn trượt -> P(thuộc nhóm targetIndex)
  shooterMissGivenGroup(params, rng) {
    const { sizes, hitRates, targetIndex } = params;
    const total = sizes.reduce((a, b) => a + b, 0);
    while (true) {
      let r = rng() * total;
      let grp = sizes.length - 1;
      for (let i = 0; i < sizes.length; i++) {
        r -= sizes[i];
        if (r <= 0) { grp = i; break; }
      }
      if (rng() >= hitRates[grp]) {
        return { hit: grp === targetIndex, bucket: `Nhóm ${grp + 1}` };
      }
    }
  },

  // Bài 2.3 Ví dụ 4: 3 xạ thủ bắn độc lập với xác suất probs[] -> đúng 1 hoặc ít nhất 2 người trúng
  independentShooters(params, rng) {
    const { probs, mode } = params;
    let hits = 0;
    for (const p of probs) if (rng() < p) hits++;
    const ok = mode === 'exact1' ? hits === 1 : mode === 'atLeast2' ? hits >= 2 : hits >= 1;
    return { hit: ok, bucket: `${hits} trúng` };
  },

  // Bài 2.3 Ví dụ 3: Chùm k chìa khóa, đúng 1 chìa mở được, thử không hoàn lại -> mở đúng lần targetTry
  keyOnTry(params, rng) {
    const { totalKeys, targetTry } = params;
    const pos = Math.floor(rng() * totalKeys) + 1;
    return { hit: pos === targetTry, bucket: `Lần ${pos}` };
  },

  // Bài 2.3 Ví dụ 2: 2 túi bóng độc lập -> lấy mỗi túi 1 quả, cùng màu
  twoBagsSameColor(params, rng) {
    const { bag1White, bag1Total, bag2White, bag2Total } = params;
    const w1 = rng() < bag1White / bag1Total;
    const w2 = rng() < bag2White / bag2Total;
    const same = w1 === w2;
    const label = w1 && w2 ? '2 Trắng' : !w1 && !w2 ? '2 Xanh' : 'Khác màu';
    return { hit: same, bucket: label };
  },

  // Bài 2.4 Ví dụ 3: Radar bắn tốc độ ở 4 vị trí
  radarTicket(params, rng) {
    const { routeProbs, activeRates } = params;
    const r = rng();
    let acc = 0;
    let loc = routeProbs.length - 1;
    for (let i = 0; i < routeProbs.length; i++) {
      acc += routeProbs[i];
      if (r < acc) { loc = i; break; }
    }
    const caught = rng() < activeRates[loc];
    return { hit: caught, bucket: caught ? 'Bị phạt' : 'An toàn' };
  },

  // Bài 3.2.2 Ví dụ 4: Phân phối mũ F(x) = 1 - e^(-lambda*x) -> P(X < threshold)
  exponentialLessThan(params, rng) {
    const { lambda, threshold } = params;
    let u = rng();
    if (u < 1e-12) u = 1e-12;
    const x = -Math.log(1 - u) / lambda;
    const bucket = x < threshold ? `< ${threshold}` : `>= ${threshold}`;
    return { hit: x < threshold, bucket };
  },

  // Bài 3.2.2 Ví dụ 2: Hàm mật độ tam giác trên (0, 2) đối xứng quanh 1 -> P(a < X < b)
  triangular02(params, rng) {
    const { a, b } = params;
    // Tổng 2 biến đều U(0,1) có đúng mật độ tam giác f(x)=x (0<x<1), 2-x (1<=x<2)
    const x = rng() + rng();
    const bin = x < 0.5 ? '0–0.5' : x < 1 ? '0.5–1' : x < 1.5 ? '1–1.5' : '1.5–2';
    return { hit: x > a && x < b, bucket: bin };
  },

  // Bài 5.1 / 8.3: Kỳ vọng mẫu trung bình của n biến chuẩn hoặc tổng thể cho trước vượt ngưỡng
  sampleMeanRange(params, rng) {
    const { mu, sigma, n, a, b } = params;
    let sum = 0;
    for (let i = 0; i < n; i++) sum += randNormal(mu, sigma, rng);
    const mean = sum / n;
    const hit = mean >= a && mean <= b;
    return { hit, bucket: hit ? 'Trong khoảng' : 'Ngoài khoảng' };
  }
};

function drawUrn(items, drawCount, replacement, rng) {
  const counts = {};
  if (replacement) {
    const entries = Object.entries(items);
    const total = entries.reduce((s, [, c]) => s + c, 0);
    for (let d = 0; d < drawCount; d++) {
      let r = rng() * total;
      for (const [k, c] of entries) {
        r -= c;
        if (r <= 0) {
          counts[k] = (counts[k] || 0) + 1;
          break;
        }
      }
    }
    return counts;
  }

  // Không hoàn lại: rút ngẫu nhiên từng phần tử và giảm số lượng trong hộp
  const bag = { ...items };
  let total = Object.values(bag).reduce((s, c) => s + c, 0);
  for (let d = 0; d < drawCount && total > 0; d++) {
    let r = rng() * total;
    for (const k of Object.keys(bag)) {
      if (bag[k] <= 0) continue;
      r -= bag[k];
      if (r <= 0) {
        bag[k]--;
        total--;
        counts[k] = (counts[k] || 0) + 1;
        break;
      }
    }
  }
  return counts;
}

export function runSimulation(spec, N, rng = mulberry32(Date.now())) {
  if (!spec || !spec.type) {
    throw new Error('Câu hỏi không có cấu hình mô phỏng hợp lệ.');
  }

  const trials = Math.max(1, Number(N) || 10);
  const bucketMap = new Map();
  let hits = 0;

  const incBucket = (label) => {
    bucketMap.set(label, (bucketMap.get(label) || 0) + 1);
  };

  for (let i = 0; i < trials; i++) {
    const p = spec.params || {};

    if (spec.type === 'coin') {
      const k = p.k || 1;
      const prob = p.p ?? 0.5;
      let heads = 0;
      for (let j = 0; j < k; j++) if (rng() < prob) heads++;
      incBucket(`${heads} Ngửa`);
      if (compareOp(heads, p.op || '>=', p.target ?? 1)) hits++;
    } else if (spec.type === 'dice') {
      const k = p.k || 1;
      let sum = 0;
      const rolls = [];
      for (let j = 0; j < k; j++) {
        const face = Math.floor(rng() * 6) + 1;
        rolls.push(face);
        sum += face;
      }
      if (p.mode === 'oddGiven') {
        // Điều kiện hóa mặt lẻ cho 1 xúc xắc
        let face = rolls[0];
        while (face % 2 === 0) face = Math.floor(rng() * 6) + 1;
        incBucket(`Mặt ${face}`);
        if (face === (p.target ?? 3)) hits++;
      } else {
        incBucket(k === 1 ? `Mặt ${sum}` : `Tổng ${sum}`);
        if (compareOp(sum, p.op || '==', p.target ?? 7)) hits++;
      }
    } else if (spec.type === 'urn') {
      const drawn = drawUrn(p.items, p.draw, Boolean(p.replacement), rng);
      const targetColor = p.targetColor;
      const c = drawn[targetColor] || 0;
      incBucket(`${c} ${targetColor}`);
      if (compareOp(c, p.op || '==', p.target ?? 1)) hits++;
    } else if (spec.type === 'binomial') {
      const n = p.n || 10;
      const prob = p.p ?? 0.5;
      let succ = 0;
      for (let j = 0; j < n; j++) if (rng() < prob) succ++;
      incBucket(`k=${succ}`);
      if (compareOp(succ, p.op || '==', p.target ?? 0)) hits++;
    } else if (spec.type === 'poisson') {
      const x = randPoisson(p.lambda ?? 3, rng);
      incBucket(`k=${x}`);
      if (compareOp(x, p.op || '==', p.target ?? 0)) hits++;
    } else if (spec.type === 'normal') {
      const mu = p.mu ?? 0;
      const sigma = p.sigma ?? 1;
      const x = randNormal(mu, sigma, rng);
      const a = p.a ?? -Infinity;
      const b = p.b ?? Infinity;
      const ok = x >= a && x <= b;
      // Gom nhóm vào 6 khoảng theo độ lệch chuẩn để histogram gọn gàng
      const z = (x - mu) / sigma;
      const label = z < -2 ? '<-2σ' : z < -1 ? '-2σ..-1σ' : z < 0 ? '-1σ..0' : z < 1 ? '0..1σ' : z < 2 ? '1σ..2σ' : '>2σ';
      incBucket(label);
      if (ok) hits++;
    } else if (spec.type === 'custom') {
      const fn = CUSTOM_SIMULATORS[p.fn];
      if (!fn) throw new Error(`Không tìm thấy hàm mô phỏng custom "${p.fn}"`);
      const res = fn(p, rng);
      incBucket(res.bucket);
      if (res.hit) hits++;
    } else {
      throw new Error(`Loại mô phỏng không hỗ trợ: ${spec.type}`);
    }
  }

  // Sắp xếp nhãn histogram gọn (giữ tối đa 10 cột đẹp mắt)
  let entries = Array.from(bucketMap.entries());
  if (spec.type === 'normal') {
    const order = ['<-2σ', '-2σ..-1σ', '-1σ..0', '0..1σ', '1σ..2σ', '>2σ'];
    entries.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
  } else {
    entries.sort((a, b) => a[0].localeCompare(b[0], 'vi', { numeric: true }));
  }
  if (entries.length > 10) {
    entries = entries.sort((a, b) => b[1] - a[1]).slice(0, 10);
  }

  return {
    hits,
    N: trials,
    estimate: hits / trials,
    histogram: {
      labels: entries.map(([l]) => l),
      counts: entries.map(([, c]) => c)
    }
  };
}
