// Engine logic thuần cho Mini Game Roguelike "Xúc Xắc Tri Thức"
// KHÔNG đụng DOM, KHÔNG dùng window/document để test tự động được bằng Node.js với seed cố định.

import { mulberry32, shuffle } from './rng.js';
import { runSimulation } from './simulators.js';
import { drawCards, applyCardEffect } from './cards.js';

export const DEFAULT_GAME_CONFIG = {
  startScore: 50,
  lives: 3,
  initialCharges: { simulation: 2, bayes: 2 },
  simCosts: { 10: 3, 50: 8, 200: 15, 1000: 25 },
  bayesCost: 10,
  detectiveBonus: 5,
  floorMultipliers: [1, 1.5, 2, 2.5],
  streakStep: 2,
  streakMax: 10,
  questionsPerRun: 20,
  demoQuestions: 5
};

// Chọn danh sách câu hỏi theo phạm vi & sắp xếp độ khó tăng dần theo 4 tầng (5 câu/tầng)
function selectRunQuestions(allQuestions, { scope = 'all', mode = 'full', questionsPerRun = 20, demoQuestions = 5, rng }) {
  const active = allQuestions.filter((q) => q.status !== 'disabled');
  const pool = scope === 'all'
    ? active
    : active.filter((q) => String(q.lessonId) === String(scope));

  const targetCount = mode === 'demo' ? demoQuestions : Math.min(questionsPerRun, pool.length);
  if (pool.length === 0) return [];

  if (mode === 'demo' || pool.length <= targetCount) {
    // Sắp xếp tăng dần theo độ khó, trộn ngẫu nhiên trong cùng độ khó
    const grouped = [1, 2, 3, 4].flatMap((d) => shuffle(pool.filter((q) => (q.difficulty || 1) === d), rng));
    return grouped.slice(0, targetCount);
  }

  // Chọn 5 câu mỗi tầng (ưu tiên độ khó tương ứng tầng 1..4; nếu thiếu lấy từ độ khó gần nhất)
  const chosen = [];
  const usedIds = new Set();
  const perFloor = Math.ceil(targetCount / 4);

  for (let floor = 1; floor <= 4 && chosen.length < targetCount; floor++) {
    const order = [floor, floor - 1, floor + 1, floor - 2, floor + 2, 1, 2, 3, 4]
      .filter((d, idx, arr) => d >= 1 && d <= 4 && arr.indexOf(d) === idx);
    let pickedInFloor = 0;
    for (const d of order) {
      const candidates = shuffle(
        pool.filter((q) => (q.difficulty || 1) === d && !usedIds.has(q.id)),
        rng
      );
      for (const q of candidates) {
        if (pickedInFloor >= perFloor || chosen.length >= targetCount) break;
        chosen.push(q);
        usedIds.add(q.id);
        pickedInFloor++;
      }
      if (pickedInFloor >= perFloor) break;
    }
  }
  return chosen;
}

export function createRun({ questions, cards = [], config = {}, seed = 'statlens-demo', scope = 'all', mode = 'full' }) {
  const cfg = {
    ...DEFAULT_GAME_CONFIG,
    ...config,
    initialCharges: { ...DEFAULT_GAME_CONFIG.initialCharges, ...(config.initialCharges || {}) },
    simCosts: { ...DEFAULT_GAME_CONFIG.simCosts, ...(config.simCosts || {}) }
  };

  const rng = mulberry32(seed);
  const runQuestions = selectRunQuestions(questions, {
    scope,
    mode,
    questionsPerRun: cfg.questionsPerRun,
    demoQuestions: cfg.demoQuestions,
    rng
  });

  return {
    seed: String(seed),
    scope: String(scope),
    mode,
    config: cfg,
    cardsPool: cards,
    rng,
    questions: runQuestions,
    currentIndex: 0,
    score: cfg.startScore,
    lives: cfg.lives,
    maxLives: cfg.lives,
    streak: 0,
    maxStreak: 0,
    charges: {
      simulation: cfg.initialCharges.simulation,
      bayes: cfg.initialCharges.bayes
    },
    // Trạng thái riêng của câu hiện tại
    currentAnswered: false,
    currentBayesUsed: false,
    currentSimResult: null,
    struckOptions: [],
    // Trạng thái rút thẻ roguelike
    pendingCardChoices: null,
    // Thống kê cuối run
    correctCount: 0,
    wrongQuestionIds: [],
    helpersUsed: { simulation: 0, bayes: 0 },
    cardsDrawn: [],
    startedAt: Date.now()
  };
}

export function getCurrentQuestion(state) {
  return state.questions[state.currentIndex] || null;
}

export function getFloorInfo(state) {
  const floor = Math.min(4, Math.floor(state.currentIndex / 5) + 1);
  const mult = state.config.floorMultipliers[floor - 1] ?? 1;
  return { floor, multiplier: mult };
}

export function isOver(state) {
  return state.lives <= 0 || state.currentIndex >= state.questions.length;
}

export function canUseSimulation(state, N) {
  const q = getCurrentQuestion(state);
  if (!q || isOver(state) || state.currentAnswered) return { ok: false, reason: 'Không thể dùng lúc này.' };
  if (!q.simulation) return { ok: false, reason: 'Không khả dụng cho câu này.' };
  const cost = Number(state.config.simCosts[String(N)] ?? state.config.simCosts[N]);
  if (!Number.isFinite(cost)) return { ok: false, reason: 'Mức mô phỏng không hợp lệ.' };
  if (state.charges.simulation <= 0) return { ok: false, reason: 'Đã hết lượt Mô phỏng.' };
  if (state.score < cost) return { ok: false, reason: `Không đủ điểm (cần ${cost}đ).` };
  return { ok: true, cost };
}

export function useSimulation(state, N) {
  const check = canUseSimulation(state, N);
  if (!check.ok) throw new Error(check.reason);

  const q = getCurrentQuestion(state);
  state.score = Math.max(0, state.score - check.cost);
  state.charges.simulation -= 1;
  state.helpersUsed.simulation += 1;

  const result = runSimulation(q.simulation, Number(N), state.rng);
  state.currentSimResult = { ...result, cost: check.cost };
  return state.currentSimResult;
}

export function canUseBayes(state) {
  const q = getCurrentQuestion(state);
  if (!q || isOver(state) || state.currentAnswered) return { ok: false, reason: 'Không thể dùng lúc này.' };
  if (!q.bayesHint) return { ok: false, reason: 'Không khả dụng cho câu này.' };
  if (state.currentBayesUsed) return { ok: false, reason: 'Đã bật Gợi ý Bayes cho câu này.' };
  const cost = Number(state.config.bayesCost);
  if (state.charges.bayes <= 0) return { ok: false, reason: 'Đã hết lượt Gợi ý Bayes.' };
  if (state.score < cost) return { ok: false, reason: `Không đủ điểm (cần ${cost}đ).` };
  return { ok: true, cost };
}

export function useBayes(state) {
  const check = canUseBayes(state);
  if (!check.ok) throw new Error(check.reason);

  const q = getCurrentQuestion(state);
  state.score = Math.max(0, state.score - check.cost);
  state.charges.bayes -= 1;
  state.helpersUsed.bayes += 1;
  state.currentBayesUsed = true;

  // KHÔNG tự loại đáp án; chỉ trả về manh mối cập nhật cho sinh viên tự suy luận
  return {
    clue: q.bayesHint.clue,
    cost: check.cost
  };
}

export function toggleStrike(state, optionId) {
  if (!state.currentBayesUsed || state.currentAnswered) {
    return { ok: false, reason: 'Chỉ gạch đáp án sau khi bật Gợi ý Bayes.' };
  }
  const idx = state.struckOptions.indexOf(optionId);
  if (idx !== -1) {
    state.struckOptions.splice(idx, 1);
    return { ok: true, struckOptions: [...state.struckOptions] };
  }
  if (state.struckOptions.length >= 2) {
    return { ok: false, reason: 'Chỉ được gạch bỏ tối đa 2 đáp án.' };
  }
  state.struckOptions.push(optionId);
  return { ok: true, struckOptions: [...state.struckOptions] };
}

export function answer(state, optionId) {
  const q = getCurrentQuestion(state);
  if (!q || state.currentAnswered || isOver(state)) {
    throw new Error('Không thể trả lời ở trạng thái hiện tại.');
  }

  state.currentAnswered = true;
  const correct = optionId === q.answer;
  const { floor, multiplier } = getFloorInfo(state);

  // Đánh giá kỹ năng gạch đáp án Bayes (nếu đã bật Bayes)
  let detectiveBonus = 0;
  let struckCorrect = false;
  if (state.currentBayesUsed && q.bayesHint) {
    const eliminable = q.bayesHint.eliminable || [];
    struckCorrect = state.struckOptions.includes(q.answer);
    if (
      state.struckOptions.length > 0 &&
      !struckCorrect &&
      state.struckOptions.every((id) => eliminable.includes(id))
    ) {
      detectiveBonus = Number(state.config.detectiveBonus) || 5;
    }
  }

  let basePoints = 0;
  let streakBonus = 0;
  if (correct) {
    basePoints = Math.round(10 * multiplier);
    streakBonus = Math.min(state.config.streakMax, state.streak * state.config.streakStep);
    state.streak += 1;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    state.correctCount += 1;
  } else {
    state.streak = 0;
    state.lives = Math.max(0, state.lives - 1);
    state.wrongQuestionIds.push(q.id);
  }

  const gained = basePoints + streakBonus + detectiveBonus;
  state.score = Math.max(0, state.score + gained);

  return {
    correct,
    selected: optionId,
    correctAnswer: q.answer,
    floor,
    multiplier,
    gained,
    breakdown: { basePoints, streakBonus, detectiveBonus },
    detectiveBonus,
    struckCorrect,
    solution: q.solution,
    realLife: q.realLife || '',
    bayesExplanation: q.bayesHint?.explanation || '',
    lessonId: q.lessonId,
    sectionKey: q.sectionKey
  };
}

export function needsCardDraw(state) {
  if (!state.currentAnswered || state.lives <= 0) return false;
  const answeredCount = state.currentIndex + 1;
  // Rút thẻ sau câu 5, 10, 15 (nếu còn câu tiếp theo)
  return (
    answeredCount > 0 &&
    answeredCount % 5 === 0 &&
    answeredCount < state.questions.length &&
    state.cardsPool.length > 0
  );
}

export function prepareCardDraw(state) {
  if (!needsCardDraw(state)) return null;
  if (!state.pendingCardChoices) {
    state.pendingCardChoices = drawCards(state.cardsPool, 3, state.rng);
  }
  return state.pendingCardChoices;
}

export function pickCard(state, index, choice = null) {
  if (!state.pendingCardChoices || !state.pendingCardChoices[index]) {
    throw new Error('Không có thẻ hợp lệ để chọn.');
  }
  const card = state.pendingCardChoices[index];
  const result = applyCardEffect(state, card, choice);
  state.cardsDrawn.push({
    afterQuestion: state.currentIndex + 1,
    cardId: card.id,
    cardName: card.name,
    choice
  });
  state.pendingCardChoices = null;
  return { card, result };
}

export function nextQuestion(state) {
  if (!state.currentAnswered) throw new Error('Hãy trả lời câu hiện tại trước khi chuyển câu.');
  if (state.pendingCardChoices) throw new Error('Hãy chọn 1 thẻ trợ giúp trước khi tiếp tục.');
  state.currentIndex += 1;
  state.currentAnswered = false;
  state.currentBayesUsed = false;
  state.currentSimResult = null;
  state.struckOptions = [];
  return !isOver(state);
}

export function summary(state) {
  const durationSec = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
  return {
    scope: state.scope,
    mode: state.mode,
    seed: state.seed,
    score: state.score,
    correctCount: state.correctCount,
    totalQuestions: state.questions.length,
    livesLeft: state.lives,
    maxStreak: state.maxStreak,
    helpersUsed: { ...state.helpersUsed },
    cardsDrawn: [...state.cardsDrawn],
    wrongQuestionIds: [...state.wrongQuestionIds],
    durationSec,
    createdAt: new Date().toISOString()
  };
}
