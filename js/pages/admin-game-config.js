// Cấu hình thông số Mini Game & trọng số thẻ Roguelike (Admin)
import { api } from '../api.js';
import { DEFAULT_GAME_CONFIG } from '../games/quiz-engine.js';
import { renderLoading, renderError, escapeHtml, confirmDialog, toast } from '../ui.js';

const root = document.getElementById('game-cfg-root');
let cfg = null;
let cards = [];

function renderPage() {
  root.innerHTML = `
    <section class="card">
      <h2 class="card-title mb-4">Thông số luật chơi &amp; Chi phí trợ giúp</h2>
      <form id="gc-form">
        <div class="grid grid-4">
          <div class="form-group">
            <label class="form-label" for="gc-start">Điểm khởi đầu</label>
            <input class="form-input mono" id="gc-start" name="startScore" type="number" min="1" value="${cfg.startScore}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="gc-lives">Số mạng ❤️</label>
            <input class="form-input mono" id="gc-lives" name="lives" type="number" min="1" max="10" value="${cfg.lives}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="gc-sim-ch">Lượt Mô phỏng ban đầu</label>
            <input class="form-input mono" id="gc-sim-ch" name="simCharges" type="number" min="1" value="${cfg.initialCharges.simulation}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="gc-bayes-ch">Lượt Bayes ban đầu</label>
            <input class="form-input mono" id="gc-bayes-ch" name="bayesCharges" type="number" min="1" value="${cfg.initialCharges.bayes}" required>
          </div>
        </div>

        <div class="grid grid-4">
          <div class="form-group">
            <label class="form-label" for="gc-c10">Giá mô phỏng N=10</label>
            <input class="form-input mono" id="gc-c10" name="c10" type="number" min="1" value="${cfg.simCosts['10']}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="gc-c50">Giá mô phỏng N=50</label>
            <input class="form-input mono" id="gc-c50" name="c50" type="number" min="1" value="${cfg.simCosts['50']}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="gc-c200">Giá mô phỏng N=200</label>
            <input class="form-input mono" id="gc-c200" name="c200" type="number" min="1" value="${cfg.simCosts['200']}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="gc-c1000">Giá mô phỏng N=1000</label>
            <input class="form-input mono" id="gc-c1000" name="c1000" type="number" min="1" value="${cfg.simCosts['1000']}" required>
          </div>
        </div>

        <div class="grid grid-4">
          <div class="form-group">
            <label class="form-label" for="gc-bayes-cost">Giá Gợi ý Bayes</label>
            <input class="form-input mono" id="gc-bayes-cost" name="bayesCost" type="number" min="1" value="${cfg.bayesCost}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="gc-bonus">Thưởng Thám tử Bayes</label>
            <input class="form-input mono" id="gc-bonus" name="detectiveBonus" type="number" min="1" value="${cfg.detectiveBonus}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="gc-qrun">Số câu / 1 run chuẩn</label>
            <input class="form-input mono" id="gc-qrun" name="questionsPerRun" type="number" min="5" max="40" value="${cfg.questionsPerRun}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="gc-qdemo">Số câu chơi thử Khách</label>
            <input class="form-input mono" id="gc-qdemo" name="demoQuestions" type="number" min="1" max="10" value="${cfg.demoQuestions}" required>
          </div>
        </div>

        <button type="submit" class="btn btn-primary">💾 Lưu cấu hình luật chơi</button>
      </form>
    </section>

    <section class="card">
      <h2 class="card-title mb-4">Bộ thẻ Roguelike (Trọng số &amp; Độ hiếm)</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Tên thẻ</th><th>Loại hiệu ứng</th><th>Độ hiếm</th><th>Trọng số (weight)</th><th>Mô tả</th><th></th></tr></thead>
          <tbody>
            ${cards.map((c) => `
              <tr>
                <td><strong>${escapeHtml(c.name)}</strong></td>
                <td class="mono text-xs">${escapeHtml(c.effect?.type || '')}</td>
                <td>
                  <select class="form-select" data-card-rarity="${escapeHtml(c.id)}" aria-label="Độ hiếm thẻ">
                    <option value="common" ${c.rarity === 'common' ? 'selected' : ''}>common</option>
                    <option value="uncommon" ${c.rarity === 'uncommon' ? 'selected' : ''}>uncommon</option>
                    <option value="rare" ${c.rarity === 'rare' ? 'selected' : ''}>rare</option>
                  </select>
                </td>
                <td><input class="form-input mono" type="number" min="1" max="100" data-card-weight="${escapeHtml(c.id)}" value="${c.weight}" aria-label="Trọng số thẻ"></td>
                <td><input class="form-input" data-card-desc="${escapeHtml(c.id)}" value="${escapeHtml(c.description)}" aria-label="Mô tả thẻ"></td>
                <td><button type="button" class="btn btn-outline btn-sm" data-save-card="${escapeHtml(c.id)}">Lưu</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  root.querySelector('#gc-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const nums = [
      f.startScore.value, f.lives.value, f.simCharges.value, f.bayesCharges.value,
      f.c10.value, f.c50.value, f.c200.value, f.c1000.value,
      f.bayesCost.value, f.detectiveBonus.value, f.questionsPerRun.value, f.demoQuestions.value
    ].map(Number);

    if (nums.some((n) => !Number.isInteger(n) || n < 1)) {
      toast('Tất cả thông số phải là số nguyên dương!', 'error');
      return;
    }

    const updated = {
      ...cfg,
      startScore: Number(f.startScore.value),
      lives: Number(f.lives.value),
      initialCharges: {
        simulation: Number(f.simCharges.value),
        bayes: Number(f.bayesCharges.value)
      },
      simCosts: {
        '10': Number(f.c10.value),
        '50': Number(f.c50.value),
        '200': Number(f.c200.value),
        '1000': Number(f.c1000.value)
      },
      bayesCost: Number(f.bayesCost.value),
      detectiveBonus: Number(f.detectiveBonus.value),
      questionsPerRun: Number(f.questionsPerRun.value),
      demoQuestions: Number(f.demoQuestions.value)
    };
    cfg = await api.update('gameConfig', null, updated);
    toast('Đã lưu cấu hình Mini Game!', 'success');
  });

  root.querySelectorAll('[data-save-card]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.saveCard;
      const weight = Number(root.querySelector(`[data-card-weight="${id}"]`).value);
      const rarity = root.querySelector(`[data-card-rarity="${id}"]`).value;
      const description = root.querySelector(`[data-card-desc="${id}"]`).value.trim();
      if (!Number.isInteger(weight) || weight < 1) {
        toast('Trọng số thẻ phải là số nguyên dương.', 'error');
        return;
      }
      await api.update('cards', id, { weight, rarity, description });
      toast('Đã cập nhật thẻ Roguelike!', 'success');
      load();
    });
  });
}

document.getElementById('btn-default-cfg').addEventListener('click', async () => {
  const ok = await confirmDialog({
    title: 'Khôi phục cấu hình game mặc định?',
    message: 'Đưa toàn bộ chi phí mô phỏng, số mạng và lượt trợ giúp về giá trị chuẩn của StatLens Learn.'
  });
  if (!ok) return;
  cfg = await api.update('gameConfig', null, DEFAULT_GAME_CONFIG);
  toast('Đã khôi phục cấu hình mặc định!', 'success');
  renderPage();
});

async function load() {
  renderLoading(root, 5);
  try {
    [cfg, cards] = await Promise.all([api.get('gameConfig'), api.list('cards')]);
    renderPage();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: load });
  }
}

load();
