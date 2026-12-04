// Hệ thống thẻ Roguelike (mở rộng được qua bảng effectHandlers)
import { pickWeightedUnique } from './rng.js';

export const effectHandlers = {
  // Cộng lượt cho một trợ giúp cố định ('simulation' hoặc 'bayes')
  addCharge(state, payload) {
    const helper = payload.helper;
    const amount = Number(payload.amount) || 1;
    if (helper in state.charges) {
      state.charges[helper] += amount;
    }
    return {
      applied: true,
      message: `Đã cộng +${amount} lượt ${helper === 'simulation' ? 'Mô phỏng' : 'Gợi ý Bayes'}.`
    };
  },

  // Cộng lượt cho trợ giúp sinh viên tự chọn
  addChargeChoice(state, payload, choice) {
    const helper = choice === 'bayes' ? 'bayes' : 'simulation';
    const amount = Number(payload.amount) || 1;
    state.charges[helper] += amount;
    return {
      applied: true,
      message: `Đã cộng +${amount} lượt ${helper === 'simulation' ? 'Mô phỏng' : 'Gợi ý Bayes'} theo lựa chọn của bạn.`
    };
  },

  // Thẻ hiếm: hồi đầy tất cả lượt trợ giúp về ít nhất mức khởi đầu
  refillAllCharges(state) {
    const init = state.config.initialCharges;
    state.charges.simulation = Math.max(state.charges.simulation, init.simulation);
    state.charges.bayes = Math.max(state.charges.bayes, init.bayes);
    return {
      applied: true,
      message: `Đã hồi đầy lượt trợ giúp (Mô phỏng: ${state.charges.simulation}, Bayes: ${state.charges.bayes})!`
    };
  }
};

export function drawCards(pool, count = 3, rng = Math.random) {
  return pickWeightedUnique(pool, count, rng);
}

export function applyCardEffect(state, card, choice = null) {
  const handler = effectHandlers[card?.effect?.type];
  if (!handler) {
    return { applied: false, message: `Hiệu ứng thẻ "${card?.effect?.type}" chưa được hỗ trợ.` };
  }
  return handler(state, card.effect.payload || {}, choice);
}
