// Điều khiển giao diện Mini Game Roguelike "Xúc Xắc Tri Thức"
// Kết nối quiz-engine.js (thuần logic), charts.js (histogram SVG) và api.js (lưu gameRuns)

import { api } from '../api.js';
import { getSession } from '../auth.js';
import { pageUrl } from '../paths.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, formatDateTime, toast } from '../ui.js';
import { renderMarkdown } from '../modules/markdown.js';
import { renderBarChartSvg } from '../modules/charts.js';
import {
  createRun,
  getCurrentQuestion,
  getFloorInfo,
  canUseSimulation,
  useSimulation,
  canUseBayes,
  useBayes,
  toggleStrike,
  answer,
  needsCardDraw,
  prepareCardDraw,
  pickCard,
  nextQuestion,
  isOver,
  summary
} from '../games/quiz-engine.js';

const root = document.getElementById('game-root');
const statsRoot = document.getElementById('game-stats-root');
const tabButtons = Array.from(document.querySelectorAll('[data-game-tab]'));
const params = new URLSearchParams(window.location.search);
const isDemoMode = params.get('mode') === 'demo';
const presetLesson = params.get('lesson') || 'all';
let activeTab = params.get('tab') === 'leaderboard' ? 'leaderboard' : 'play';

let allQuestions = [];
let cardsPool = [];
let gameConfig = {};
let lessonsList = [];
let allRuns = [];
let usersMap = new Map();
let lbSortBy = 'bestScore';
let lbClassFilter = 'all';
let runState = null;
let lastFeedback = null;
let inCardScreen = false;
let revealedCardIndex = null;
let lastCardChoices = [];
let simAnimating = false;
let skipAnimFlag = false;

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

function renderSetupScreen() {
  const lessonOptions = lessonsList
    .map((l) => `<option value="${l.id}" ${String(l.id) === String(presetLesson) ? 'selected' : ''}>${escapeHtml(l.title)}</option>`)
    .join('');
  const defaultSeed = `SL-${new Date().toISOString().slice(0, 10).replaceAll('-', '')}`;

  root.innerHTML = `
    ${isDemoMode ? `
      <div class="alert alert-info row-between">
        <span>👋 Chế độ chơi thử dành cho Khách: <strong>${gameConfig.demoQuestions || 5} câu</strong> (không lưu điểm). Đăng nhập Sinh viên để chơi đủ 20 câu &amp; lên bảng xếp hạng!</span>
        <a class="btn btn-primary btn-sm" href="${pageUrl('auth/login.html')}">Đăng nhập</a>
      </div>
    ` : ''}

    <section class="card">
      <h2 class="card-title mb-2">Thiết lập lượt chơi mới</h2>
      <p class="text-sm text-muted mb-4">
        Bạn bắt đầu với <strong>${gameConfig.startScore} điểm</strong>, <strong>${gameConfig.lives} mạng ❤️</strong>,
        <strong>${gameConfig.initialCharges.simulation} lượt Mô phỏng</strong> và <strong>${gameConfig.initialCharges.bayes} lượt Gợi ý Bayes</strong>.
        Mỗi 5 câu sẽ được rút 1 trong 3 thẻ hồi lượt trợ giúp!
      </p>

      <form id="game-setup-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="game-scope">Phạm vi câu hỏi</label>
            <select class="form-select" id="game-scope" name="scope">
              <option value="all" ${presetLesson === 'all' ? 'selected' : ''}>Tổng hợp 14 bài (${gameConfig.questionsPerRun} câu / 4 tầng)</option>
              ${lessonOptions}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="game-seed">Seed ngẫu nhiên (tùy chọn — để tái lập khi demo)</label>
            <input class="form-input mono" id="game-seed" name="seed" value="${defaultSeed}">
          </div>
        </div>
        <button type="submit" class="btn btn-game btn-lg">🚀 Bắt đầu lượt chơi</button>
      </form>
    </section>
  `;

  root.querySelector('#game-setup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const scope = form.scope.value;
    const seed = form.seed.value.trim() || String(Date.now());
    runState = createRun({
      questions: allQuestions,
      cards: cardsPool,
      config: gameConfig,
      seed,
      scope,
      mode: isDemoMode ? 'demo' : 'full'
    });
    if (runState.questions.length === 0) {
      toast('Không có câu hỏi nào cho phạm vi này!', 'error');
      return;
    }
    lastFeedback = null;
    inCardScreen = false;
    revealedCardIndex = null;
    renderGamePlay();
  });
}

function renderHud() {
  const { floor, multiplier } = getFloorInfo(runState);
  const hearts = '❤️'.repeat(runState.lives) + '🖤'.repeat(Math.max(0, runState.maxLives - runState.lives));
  return `
    <div class="game-hud" role="status" aria-label="Thông số lượt chơi">
      <div class="hud-item">
        <span class="hud-label">Câu hỏi</span>
        <span class="hud-value">${Math.min(runState.currentIndex + 1, runState.questions.length)}/${runState.questions.length}</span>
      </div>
      <div class="hud-item">
        <span class="hud-label">Tầng (×${multiplier})</span>
        <span class="hud-value">Tầng ${floor}</span>
      </div>
      <div class="hud-item">
        <span class="hud-label">Điểm (Tiền)</span>
        <span class="hud-value score">${runState.score}</span>
      </div>
      <div class="hud-item">
        <span class="hud-label">Mạng</span>
        <span class="hud-value lives" aria-label="${runState.lives} mạng">${hearts}</span>
      </div>
      <div class="hud-item">
        <span class="hud-label">Chuỗi đúng</span>
        <span class="hud-value">🔥 ${runState.streak}</span>
      </div>
    </div>
  `;
}

function renderGamePlay() {
  if (isOver(runState)) {
    renderSummary();
    return;
  }
  if (inCardScreen) {
    renderCardDrawScreen();
    return;
  }

  const q = getCurrentQuestion(runState);
  const simTiers = Object.entries(runState.config.simCosts);
  const bayesCheck = canUseBayes(runState);

  const optionsHtml = q.options.map((opt) => {
    const isStruck = runState.struckOptions.includes(opt.id);
    let stateClass = '';
    if (runState.currentAnswered) {
      if (opt.id === q.answer) stateClass = 'is-correct';
      else if (lastFeedback?.selected === opt.id) stateClass = 'is-wrong';
    }
    const strikeBtnHtml = runState.currentBayesUsed && !runState.currentAnswered
      ? `<button type="button" class="strike-btn ${isStruck ? 'active' : ''}" data-strike="${opt.id}" title="Tự gạch bỏ đáp án vô lý">${isStruck ? 'Bỏ gạch' : '✕ Gạch'}</button>`
      : '';

    return `
      <div class="option-row">
        <button type="button" class="option-btn ${isStruck ? 'is-struck' : ''} ${stateClass}" data-answer="${opt.id}" ${runState.currentAnswered ? 'disabled' : ''}>
          <span class="option-letter">${opt.id}</span>
          <span>${renderMarkdown(opt.text)}</span>
        </button>
        ${strikeBtnHtml}
      </div>
    `;
  }).join('');

  const simButtonsHtml = q.simulation
    ? simTiers.map(([nVal, cost]) => {
        const chk = canUseSimulation(runState, nVal);
        return `
          <button type="button" class="btn btn-secondary btn-sm" data-sim-n="${nVal}" ${!chk.ok || simAnimating ? 'disabled' : ''} title="${escapeHtml(chk.ok ? `Mô phỏng ${nVal} lần (-${cost}đ)` : chk.reason)}">
            N=${nVal} (-${cost}đ)
          </button>
        `;
      }).join('')
    : '<span class="text-xs text-muted">Không khả dụng cho câu lý thuyết này.</span>';

  const simResultHtml = runState.currentSimResult
    ? `
      <div class="sim-result-box" id="sim-result-box">
        <div class="row-between">
          <div>
            <span class="badge badge-primary">Kết quả Monte Carlo (N = ${runState.currentSimResult.N})</span>
            <div class="sim-estimate-big">p̂ = ${runState.currentSimResult.estimate.toFixed(4)} (${runState.currentSimResult.hits}/${runState.currentSimResult.N})</div>
          </div>
          ${simAnimating ? '<button type="button" class="btn btn-ghost btn-sm" id="btn-skip-anim">Bỏ qua hiệu ứng</button>' : ''}
        </div>
        ${renderBarChartSvg({
          labels: runState.currentSimResult.histogram.labels,
          counts: runState.currentSimResult.histogram.counts,
          height: 170,
          color: 'var(--accent-primary)'
        })}
        <p class="text-xs text-muted mt-2">💡 <em>N càng lớn, tần suất thực nghiệm p̂ càng tiến gần xác suất lý thuyết thật (Luật số lớn).</em></p>
      </div>
    `
    : '';

  const bayesClueHtml = runState.currentBayesUsed && q.bayesHint
    ? `
      <div class="bayes-clue-box">
        <strong>🕵️ Manh mối Bayes (Điều kiện cập nhật):</strong>
        <div class="mt-2">${renderMarkdown(q.bayesHint.clue)}</div>
        <p class="text-xs text-muted mt-2">Hãy tự bấm nút <strong>✕ Gạch</strong> cạnh các đáp án vô lý (tối đa 2 đáp án) để nhận thưởng <strong>Thám tử Bayes (+${runState.config.detectiveBonus}đ)</strong>!</p>
      </div>
    `
    : '';

  let feedbackHtml = '';
  if (runState.currentAnswered && lastFeedback) {
    const anchor = `bai-${lastFeedback.lessonId}-${String(lastFeedback.sectionKey).replaceAll('.', '-')}`;
    const reviewHref = isDemoMode && lastFeedback.lessonId === 1
      ? pageUrl(`visitor/lesson-preview.html#${anchor}`)
      : pageUrl(`student/lesson.html?id=${lastFeedback.lessonId}#${anchor}`);
    const bd = lastFeedback.breakdown;
    feedbackHtml = `
      <div class="feedback-panel ${lastFeedback.correct ? 'correct' : 'wrong'}" role="status">
        <div class="row-between mb-2">
          <strong>${lastFeedback.correct ? '✅ Chính xác!' : `❌ Chưa đúng! Đáp án đúng là ${lastFeedback.correctAnswer}`}</strong>
          <span class="badge ${lastFeedback.correct ? 'badge-success' : 'badge-danger'}">+${lastFeedback.gained} điểm</span>
        </div>
        <p class="text-xs text-muted mb-2">
          Chi tiết điểm: Gốc ${bd.basePoints}đ (×${lastFeedback.multiplier}) + Chuỗi ${bd.streakBonus}đ + Thám tử Bayes ${bd.detectiveBonus}đ
        </p>
        ${lastFeedback.struckCorrect ? '<div class="alert alert-warning">⚠️ Bạn đã gạch nhầm đáp án đúng khi dùng Gợi ý Bayes! Hãy xem lại phân tích cập nhật bên dưới.</div>' : ''}
        <div class="text-sm mb-2"><strong>Lời giải:</strong> ${renderMarkdown(lastFeedback.solution)}</div>
        ${lastFeedback.bayesExplanation ? `<div class="text-sm mb-2"><strong>Cập nhật Bayes (Prior → Posterior):</strong> ${renderMarkdown(lastFeedback.bayesExplanation)}</div>` : ''}
        ${lastFeedback.realLife ? `<div class="text-sm mb-2"><strong>💡 Liên hệ đời thường:</strong> ${renderMarkdown(lastFeedback.realLife)}</div>` : ''}
        <div class="row-between mt-4">
          <a class="btn btn-outline btn-sm" href="${reviewHref}" target="_blank" rel="noopener">📖 Xem lại mục ${escapeHtml(lastFeedback.sectionKey)} trong bài giảng →</a>
          <button type="button" class="btn btn-primary" id="btn-next-step">
            ${isOver(runState) ? 'Xem tổng kết →' : needsCardDraw(runState) ? '🃏 Rút thẻ trợ giúp →' : 'Câu tiếp theo →'}
          </button>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    ${renderHud()}
    <section class="question-card">
      <div class="row-between">
        <span class="badge badge-primary">Bài ${q.lessonId} · Mục ${escapeHtml(q.sectionKey)}</span>
        <span class="badge">Độ khó ${'★'.repeat(q.difficulty || 1)}</span>
      </div>

      <div class="question-stem">${renderMarkdown(q.stem)}</div>

      <div class="options-grid">${optionsHtml}</div>

      <div class="helpers-bar">
        <div class="helper-box">
          <div class="row-between">
            <strong>🧪 Mô phỏng Monte Carlo</strong>
            <span class="badge badge-primary">Còn ${runState.charges.simulation} lượt</span>
          </div>
          <div class="sim-tier-btns">${simButtonsHtml}</div>
        </div>

        <div class="helper-box">
          <div class="row-between">
            <strong>🕵️ Gợi ý Bayes</strong>
            <span class="badge badge-info">Còn ${runState.charges.bayes} lượt</span>
          </div>
          <div class="mt-2">
            ${q.bayesHint
              ? `<button type="button" class="btn btn-outline btn-sm" id="btn-use-bayes" ${!bayesCheck.ok ? 'disabled' : ''} title="${escapeHtml(bayesCheck.ok ? `Mở manh mối cập nhật (-${bayesCheck.cost}đ)` : bayesCheck.reason)}">
                  ${runState.currentBayesUsed ? 'Đã bật manh mối Bayes' : `Mở manh mối (-${runState.config.bayesCost}đ)`}
                </button>`
              : '<span class="text-xs text-muted">Không khả dụng cho câu này.</span>'}
          </div>
        </div>
      </div>

      ${simResultHtml}
      ${bayesClueHtml}
      ${feedbackHtml}
    </section>
  `;

  renderKaTeX(root);

  // Gắn sự kiện chọn đáp án
  root.querySelectorAll('[data-answer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (runState.currentAnswered) return;
      lastFeedback = answer(runState, btn.dataset.answer);
      renderGamePlay();
    });
  });

  // Gắn sự kiện gạch bỏ đáp án vô lý (Bayes)
  root.querySelectorAll('[data-strike]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const res = toggleStrike(runState, btn.dataset.strike);
      if (!res.ok) toast(res.reason, 'warning');
      renderGamePlay();
    });
  });

  // Gắn sự kiện chạy mô phỏng Monte Carlo (có animation ngắn <= 500ms, tôn trọng cài đặt fast)
  root.querySelectorAll('[data-sim-n]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const nVal = Number(btn.dataset.simN);
      try {
        const fast = localStorage.getItem('statlens:gameAnim') === 'fast';
        const finalRes = useSimulation(runState, nVal);
        if (fast) {
          renderGamePlay();
          return;
        }
        simAnimating = true;
        skipAnimFlag = false;
        const steps = 4;
        for (let s = 1; s <= steps; s++) {
          if (skipAnimFlag) break;
          runState.currentSimResult = {
            ...finalRes,
            N: Math.max(1, Math.round((finalRes.N * s) / steps)),
            hits: Math.round((finalRes.hits * s) / steps),
            histogram: {
              labels: finalRes.histogram.labels,
              counts: finalRes.histogram.counts.map((c) => Math.round((c * s) / steps))
            }
          };
          renderGamePlay();
          root.querySelector('#btn-skip-anim')?.addEventListener('click', () => { skipAnimFlag = true; });
          await new Promise((r) => setTimeout(r, 110));
        }
        runState.currentSimResult = finalRes;
        simAnimating = false;
        renderGamePlay();
      } catch (err) {
        simAnimating = false;
        toast(err.message, 'error');
      }
    });
  });

  // Gắn sự kiện bật Gợi ý Bayes
  root.querySelector('#btn-use-bayes')?.addEventListener('click', () => {
    try {
      useBayes(runState);
      toast('Đã mở manh mối Bayes! Hãy tự gạch đáp án vô lý.', 'info');
      renderGamePlay();
    } catch (err) {
      toast(err.message, 'error');
    }
  });

  // Gắn sự kiện chuyển câu hoặc mở màn rút thẻ
  root.querySelector('#btn-next-step')?.addEventListener('click', () => {
    if (isOver(runState)) {
      renderSummary();
      return;
    }
    if (needsCardDraw(runState)) {
      lastCardChoices = prepareCardDraw(runState) || [];
      inCardScreen = true;
      revealedCardIndex = null;
      renderCardDrawScreen();
      return;
    }
    nextQuestion(runState);
    lastFeedback = null;
    renderGamePlay();
  });
}

function renderCardDrawScreen() {
  const choices = runState.pendingCardChoices || lastCardChoices;
  const cardsHtml = choices.map((c, idx) => {
    if (revealedCardIndex === null) {
      return `
        <button type="button" class="rogue-card facedown" data-pick-card="${idx}">
          <span class="state-icon" aria-hidden="true">🃏</span>
          <strong>Thẻ bí ẩn #${idx + 1}</strong>
          <span class="text-xs">Bấm để lật thẻ</span>
        </button>
      `;
    }
    const isChosen = idx === revealedCardIndex;
    return `
      <div class="rogue-card rarity-${escapeHtml(c.rarity)} ${isChosen ? '' : 'dimmed'}">
        <span class="badge ${c.rarity === 'rare' ? 'badge-game' : 'badge-primary'}">${isChosen ? '✓ Đã chọn' : 'Bỏ lỡ'} · ${escapeHtml(c.rarity)}</span>
        <h3>${escapeHtml(c.name)}</h3>
        <p class="text-sm text-muted">${escapeHtml(c.description)}</p>
      </div>
    `;
  }).join('');

  root.innerHTML = `
    ${renderHud()}
    <section class="card cards-stage">
      <span class="badge badge-game mb-2">Phần thưởng vượt tầng (Sau câu ${runState.currentIndex + 1})</span>
      <h2 class="page-title">🃏 Rút 1 trong 3 thẻ trợ giúp</h2>
      <p class="text-sm text-muted">Chọn một thẻ úp để hồi lượt Mô phỏng hoặc Gợi ý Bayes cho tầng tiếp theo.</p>

      <div class="cards-grid">${cardsHtml}</div>

      <div id="card-choice-prompt" class="hidden mb-4"></div>
      ${revealedCardIndex !== null ? '<button type="button" class="btn btn-primary btn-lg" id="btn-continue-after-card">Tiếp tục lên tầng tiếp theo →</button>' : ''}
    </section>
  `;

  if (revealedCardIndex === null) {
    root.querySelectorAll('[data-pick-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.pickCard);
        const card = choices[idx];
        if (card.effect.type === 'addChargeChoice') {
          const promptEl = root.querySelector('#card-choice-prompt');
          promptEl.classList.remove('hidden');
          promptEl.innerHTML = `
            <div class="alert alert-info">
              <strong>Bạn rút được "${escapeHtml(card.name)}"!</strong> Chọn loại trợ giúp muốn cộng +1 lượt:
              <div class="row-center mt-2">
                <button type="button" class="btn btn-primary btn-sm" data-apply-choice="simulation">+1 lượt Mô phỏng</button>
                <button type="button" class="btn btn-outline btn-sm" data-apply-choice="bayes">+1 lượt Gợi ý Bayes</button>
              </div>
            </div>
          `;
          promptEl.querySelectorAll('[data-apply-choice]').forEach((cBtn) => {
            cBtn.addEventListener('click', () => {
              const { result } = pickCard(runState, idx, cBtn.dataset.applyChoice);
              revealedCardIndex = idx;
              toast(result.message, 'success');
              renderCardDrawScreen();
            });
          });
        } else {
          const { result } = pickCard(runState, idx);
          revealedCardIndex = idx;
          toast(result.message, 'success');
          renderCardDrawScreen();
        }
      });
    });
  } else {
    root.querySelector('#btn-continue-after-card')?.addEventListener('click', () => {
      inCardScreen = false;
      revealedCardIndex = null;
      nextQuestion(runState);
      lastFeedback = null;
      renderGamePlay();
    });
  }
}

async function renderSummary() {
  const sum = summary(runState);
  const session = getSession();
  let savedNote = 'Chế độ chơi thử của Khách — kết quả không lưu vào bảng xếp hạng.';

  if (!isDemoMode && session) {
    try {
      await api.create('gameRuns', {
        userId: session.id,
        userName: session.name,
        className: session.className || '65CNTT1',
        ...sum
      });
      allRuns = await api.list('gameRuns', { sort: '-createdAt' });
      renderStatsAndLeaderboard();
      savedNote = 'Đã lưu kết quả lượt chơi vào Thống kê cá nhân và Bảng xếp hạng!';
      toast(savedNote, 'success');
    } catch (err) {
      savedNote = `Chưa lưu được kết quả: ${err.message}`;
    }
  }

  root.innerHTML = `
    <section class="card">
      <div class="row-between mb-4">
        <div>
          <span class="badge ${sum.livesLeft > 0 ? 'badge-success' : 'badge-danger'} mb-2">${sum.livesLeft > 0 ? '🏆 Hoàn thành lượt chơi!' : '💔 Hết mạng'}</span>
          <h2 class="page-title">Tổng kết "Xúc Xắc Tri Thức"</h2>
          <p class="text-sm text-muted">${escapeHtml(savedNote)}</p>
        </div>
        <span class="badge mono">Seed: ${escapeHtml(sum.seed)}</span>
      </div>

      <div class="grid grid-4 mb-4">
        <div class="card kpi-card">
          <span class="kpi-label">Tổng điểm</span>
          <span class="kpi-value">${sum.score}</span>
        </div>
        <div class="card kpi-card">
          <span class="kpi-label">Trả lời đúng</span>
          <span class="kpi-value">${sum.correctCount}/${sum.totalQuestions}</span>
        </div>
        <div class="card kpi-card">
          <span class="kpi-label">Chuỗi đúng cao nhất</span>
          <span class="kpi-value">${sum.maxStreak}</span>
        </div>
        <div class="card kpi-card">
          <span class="kpi-label">Trợ giúp đã dùng</span>
          <span class="kpi-value">${sum.helpersUsed.simulation + sum.helpersUsed.bayes}</span>
          <span class="kpi-sub">Mô phỏng: ${sum.helpersUsed.simulation} · Bayes: ${sum.helpersUsed.bayes}</span>
        </div>
      </div>

      <div class="row">
        <button type="button" class="btn btn-game" id="btn-play-again">🎲 Chơi lượt mới</button>
        <button type="button" class="btn btn-primary" id="btn-view-leaderboard">🏆 Xem Bảng xếp hạng &amp; Thống kê</button>
        ${!isDemoMode ? '<a class="btn btn-outline" href="dashboard.html">Về Bảng điều khiển</a>' : `<a class="btn btn-outline" href="${pageUrl('auth/login.html')}">Đăng nhập để lưu điểm</a>`}
      </div>
    </section>
  `;

  root.querySelector('#btn-play-again')?.addEventListener('click', renderSetupScreen);
  root.querySelector('#btn-view-leaderboard')?.addEventListener('click', () => switchTab('leaderboard'));
}

// Chuyển đổi giữa tab Chơi Mini Game và tab Bảng xếp hạng & Thống kê
function switchTab(tab) {
  activeTab = tab === 'leaderboard' ? 'leaderboard' : 'play';
  tabButtons.forEach((btn) => {
    const isAct = btn.dataset.gameTab === activeTab;
    btn.classList.toggle('active', isAct);
    btn.setAttribute('aria-selected', String(isAct));
  });
  root.classList.toggle('hidden', activeTab !== 'play');
  statsRoot.classList.toggle('hidden', activeTab !== 'leaderboard');
  if (activeTab === 'leaderboard') renderStatsAndLeaderboard();
}

// Render Thống kê Mini Game cá nhân + Bảng xếp hạng lớp tích hợp
function renderStatsAndLeaderboard() {
  if (!statsRoot) return;
  const session = getSession();

  // 1. Thống kê Mini Game của cá nhân sinh viên (ẩn ở chế độ chơi thử khách)
  let personalSectionHtml = '';
  if (!isDemoMode && session) {
    const myRuns = allRuns
      .filter((r) => Number(r.userId) === Number(session.id))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    const bestScore = myRuns.length ? Math.max(...myRuns.map((r) => Number(r.score) || 0)) : 0;
    const maxStreak = myRuns.length ? Math.max(...myRuns.map((r) => Number(r.maxStreak) || 0)) : 0;
    const totalCorrect = myRuns.reduce((s, r) => s + (Number(r.correctCount) || 0), 0);
    const totalQ = myRuns.reduce((s, r) => s + (Number(r.totalQuestions) || 0), 0);
    const accuracy = totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0;

    // Đếm câu sai theo bài từ wrongQuestionIds để gợi ý chương cần ôn tập
    const qMap = new Map(allQuestions.map((q) => [q.id, q.lessonId]));
    const wrongByLesson = new Map();
    for (const r of myRuns) {
      for (const qid of r.wrongQuestionIds || []) {
        const lid = qMap.get(qid);
        if (lid) wrongByLesson.set(lid, (wrongByLesson.get(lid) || 0) + 1);
      }
    }
    const weakEntries = Array.from(wrongByLesson.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const weakChartHtml = weakEntries.length
      ? renderBarChartSvg({
          labels: weakEntries.map(([lid]) => `Bài ${lid}`),
          counts: weakEntries.map(([, c]) => c),
          height: 180,
          color: 'var(--color-danger)'
        })
      : '<p class="text-sm text-muted">Chưa ghi nhận câu sai nào. Hãy chơi Mini Game để hệ thống phân tích điểm yếu theo bài!</p>';

    const recentRunsHtml = myRuns.length
      ? `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>Thời gian</th><th>Phạm vi</th><th>Điểm</th><th>Đúng</th><th>Chuỗi</th></tr></thead>
          <tbody>
            ${myRuns.slice(0, 5).map((r) => `
              <tr>
                <td>${formatDateTime(r.createdAt)}</td>
                <td>${r.scope === 'all' ? 'Tổng hợp' : `Bài ${escapeHtml(r.scope)}`}</td>
                <td class="mono"><strong>${r.score}</strong></td>
                <td class="mono">${r.correctCount}/${r.totalQuestions}</td>
                <td class="mono">🔥 ${r.maxStreak || 0}</td>
              </tr>
            `).join('')}
          </tbody>
        </table></div>`
      : '<p class="text-sm text-muted">Bạn chưa hoàn thành lượt chơi nào. Chuyển sang tab Chơi Mini Game để bắt đầu!</p>';

    personalSectionHtml = `
      <div class="grid grid-4">
        <article class="card kpi-card">
          <span class="kpi-label">Số lượt đã chơi</span>
          <span class="kpi-value">${myRuns.length}</span>
          <span class="kpi-sub">Xúc Xắc Tri Thức</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Điểm cao nhất</span>
          <span class="kpi-value">${bestScore}</span>
          <span class="kpi-sub">Kỷ lục cá nhân</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Độ chính xác</span>
          <span class="kpi-value">${accuracy}%</span>
          <span class="kpi-sub">${totalCorrect}/${totalQ} câu đúng</span>
        </article>
        <article class="card kpi-card">
          <span class="kpi-label">Chuỗi đúng dài nhất</span>
          <span class="kpi-value">🔥 ${maxStreak}</span>
          <span class="kpi-sub">Liên tiếp tối đa</span>
        </article>
      </div>

      <div class="grid grid-2">
        <section class="card">
          <div class="row-between mb-2">
            <h2 class="card-title">Các bài cần ôn tập (theo câu sai)</h2>
            ${weakEntries[0] ? `<a class="btn btn-outline btn-sm" href="lesson.html?id=${weakEntries[0][0]}">Ôn Bài ${weakEntries[0][0]} →</a>` : ''}
          </div>
          ${weakChartHtml}
        </section>

        <section class="card">
          <div class="row-between mb-2">
            <h2 class="card-title">5 lượt chơi gần nhất của bạn</h2>
          </div>
          ${recentRunsHtml}
        </section>
      </div>
    `;
  }

  // 2. Bảng xếp hạng lớp tổng hợp từ entity gameRuns
  const statsByUser = new Map();
  for (const r of allRuns) {
    const u = usersMap.get(r.userId);
    const className = r.className || u?.className || '65CNTT1';
    if (lbClassFilter !== 'all' && className !== lbClassFilter) continue;

    if (!statsByUser.has(r.userId)) {
      statsByUser.set(r.userId, {
        userId: r.userId,
        name: r.userName || u?.name || `SV #${r.userId}`,
        className,
        runsCount: 0,
        bestScore: 0,
        totalScore: 0,
        maxStreak: 0,
        totalCorrect: 0,
        totalQuestions: 0
      });
    }
    const st = statsByUser.get(r.userId);
    st.runsCount += 1;
    st.bestScore = Math.max(st.bestScore, Number(r.score) || 0);
    st.totalScore += Number(r.score) || 0;
    st.maxStreak = Math.max(st.maxStreak, Number(r.maxStreak) || 0);
    st.totalCorrect += Number(r.correctCount) || 0;
    st.totalQuestions += Number(r.totalQuestions) || 0;
  }

  const rows = Array.from(statsByUser.values()).sort((a, b) => b[lbSortBy] - a[lbSortBy]);
  const medals = ['🥇', '🥈', '🥉'];
  const leaderboardBodyHtml = rows.length
    ? `<div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Hạng</th>
              <th>Sinh viên</th>
              <th>Lớp</th>
              <th>Số lượt</th>
              <th>Điểm cao nhất</th>
              <th>Tổng điểm</th>
              <th>Chuỗi dài nhất</th>
              <th>Độ chính xác</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r, i) => {
              const acc = r.totalQuestions ? Math.round((r.totalCorrect / r.totalQuestions) * 100) : 0;
              const isMe = session && Number(r.userId) === Number(session.id);
              return `
                <tr>
                  <td class="mono"><strong>${medals[i] || `#${i + 1}`}</strong></td>
                  <td><strong>${escapeHtml(r.name)}</strong> ${isMe ? '<span class="badge badge-primary">Bạn</span>' : ''}</td>
                  <td>${escapeHtml(r.className)}</td>
                  <td class="mono">${r.runsCount}</td>
                  <td class="mono"><strong>${r.bestScore}</strong></td>
                  <td class="mono">${r.totalScore}</td>
                  <td class="mono">🔥 ${r.maxStreak}</td>
                  <td class="mono">${acc}%</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>`
    : '<div id="lb-empty-slot"></div>';

  statsRoot.innerHTML = `
    ${personalSectionHtml}
    <section class="card">
      <div class="row-between mb-4">
        <div>
          <h2 class="card-title">🏆 Bảng xếp hạng lớp — Xúc Xắc Tri Thức</h2>
          <p class="text-xs text-muted">Xếp hạng sinh viên theo điểm cao nhất, tổng điểm tích lũy và chuỗi đúng dài nhất.</p>
        </div>
        <button type="button" class="btn btn-game btn-sm" id="btn-back-to-play">🎲 Chơi ngay để leo hạng</button>
      </div>
      <div class="toolbar">
        <select class="form-select" id="game-lb-sort" aria-label="Tiêu chí xếp hạng">
          <option value="bestScore" ${lbSortBy === 'bestScore' ? 'selected' : ''}>Điểm cao nhất 1 lượt</option>
          <option value="totalScore" ${lbSortBy === 'totalScore' ? 'selected' : ''}>Tổng điểm tích lũy</option>
          <option value="maxStreak" ${lbSortBy === 'maxStreak' ? 'selected' : ''}>Chuỗi đúng dài nhất</option>
        </select>
        <select class="form-select" id="game-lb-class" aria-label="Lọc theo lớp">
          <option value="all" ${lbClassFilter === 'all' ? 'selected' : ''}>Tất cả các lớp</option>
          <option value="65CNTT1" ${lbClassFilter === '65CNTT1' ? 'selected' : ''}>Lớp 65CNTT1</option>
          <option value="65CNTT2" ${lbClassFilter === '65CNTT2' ? 'selected' : ''}>Lớp 65CNTT2</option>
        </select>
      </div>
      ${leaderboardBodyHtml}
    </section>
  `;

  if (!rows.length) {
    const emptySlot = statsRoot.querySelector('#lb-empty-slot');
    renderEmpty(emptySlot, {
      title: 'Chưa có lượt chơi nào',
      message: 'Hãy là người đầu tiên ghi danh lên bảng xếp hạng lớp!'
    });
  }

  statsRoot.querySelector('#game-lb-sort')?.addEventListener('change', (e) => {
    lbSortBy = e.target.value;
    renderStatsAndLeaderboard();
  });
  statsRoot.querySelector('#game-lb-class')?.addEventListener('change', (e) => {
    lbClassFilter = e.target.value;
    renderStatsAndLeaderboard();
  });
  statsRoot.querySelector('#btn-back-to-play')?.addEventListener('click', () => switchTab('play'));
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.gameTab));
});

async function init() {
  renderLoading(root, 5);
  try {
    const [qs, cards, cfg, ls, runs, users] = await Promise.all([
      api.list('quizQuestions'),
      api.list('cards'),
      api.get('gameConfig'),
      api.list('lessons'),
      api.list('gameRuns', { sort: '-createdAt' }),
      api.list('users')
    ]);
    allQuestions = qs;
    cardsPool = cards;
    gameConfig = cfg;
    lessonsList = ls;
    allRuns = runs;
    usersMap = new Map(users.map((u) => [u.id, u]));
    for (let i = 0; i < 20; i++) {
      if (typeof window.renderMathInElement === 'function') break;
      await new Promise((r) => setTimeout(r, 50));
    }
    renderSetupScreen();
    renderStatsAndLeaderboard();
    switchTab(activeTab);
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

init();
