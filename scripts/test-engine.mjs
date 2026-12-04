// Kiểm thử tự động logic thuần của quiz-engine.js với seed cố định (không cần DOM)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createRun,
  getCurrentQuestion,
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
} from '../js/games/quiz-engine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../db.json'), 'utf8'));

// Tạo bộ 20 câu giả lập chuẩn schema để test độc lập với dữ liệu seed
function makeMockQuestions(n = 20) {
  return Array.from({ length: n }, (_, i) => ({
    id: `mock-${i + 1}`,
    lessonId: (i % 14) + 1,
    sectionKey: '1.1',
    difficulty: Math.min(4, Math.floor(i / 5) + 1),
    stem: `Câu hỏi mẫu ${i + 1}`,
    options: [
      { id: 'A', text: '$0,25$' },
      { id: 'B', text: '$0,50$' },
      { id: 'C', text: '$0,75$' },
      { id: 'D', text: '$0,90$' }
    ],
    answer: 'B',
    solution: 'Lời giải mẫu.',
    realLife: 'Liên hệ mẫu.',
    simulation: { type: 'coin', params: { k: 1, p: 0.5, op: '==', target: 1 }, expected: 0.5 },
    bayesHint: { clue: 'Manh mối mẫu', eliminable: ['A', 'D'], explanation: 'Giải thích Bayes.' },
    status: 'active'
  }));
}

// Test 1: Trừ điểm & lượt mô phỏng đúng, điểm không âm, khóa khi thiếu điểm
{
  const run = createRun({ questions: makeMockQuestions(20), cards: db.cards, config: db.gameConfig, seed: 'test-seed-1' });
  assert.equal(run.score, 50);
  assert.equal(run.lives, 3);
  assert.equal(run.charges.simulation, 2);
  assert.equal(run.charges.bayes, 2);

  const sim1 = useSimulation(run, 1000); // tốn 25đ, còn 25đ, 1 lượt
  assert.equal(run.score, 25);
  assert.equal(run.charges.simulation, 1);
  assert.equal(sim1.N, 1000);
  assert.ok(sim1.estimate > 0.4 && sim1.estimate < 0.6);

  // Tốn thêm 25đ -> về đúng 0đ, hết lượt
  useSimulation(run, 1000);
  assert.equal(run.score, 0);
  assert.equal(run.charges.simulation, 0);

  // Hết lượt mô phỏng & hết điểm cho Bayes (cần 10đ)
  assert.equal(canUseSimulation(run, 10).ok, false);
  assert.equal(canUseBayes(run).ok, false);
  assert.match(canUseBayes(run).reason, /Không đủ điểm/);
}

// Test 2: Gợi ý Bayes không tự loại đáp án, gạch tối đa 2, thưởng Thám tử Bayes +5
{
  const run = createRun({ questions: makeMockQuestions(20), cards: db.cards, config: db.gameConfig, seed: 'test-seed-2' });
  assert.equal(toggleStrike(run, 'A').ok, false, 'Chưa bật Bayes thì không được gạch');

  const hint = useBayes(run);
  assert.equal(hint.clue, 'Manh mối mẫu');
  assert.equal(run.score, 40);
  assert.equal(run.charges.bayes, 1);
  assert.equal(run.struckOptions.length, 0, 'Hệ thống không được tự loại đáp án');

  assert.equal(toggleStrike(run, 'A').ok, true);
  assert.equal(toggleStrike(run, 'D').ok, true);
  assert.equal(toggleStrike(run, 'C').ok, false, 'Chỉ gạch tối đa 2 đáp án');

  const fb = answer(run, 'B');
  assert.equal(fb.correct, true);
  assert.equal(fb.detectiveBonus, 5);
  assert.equal(fb.struckCorrect, false);
  assert.equal(fb.gained, 10 + 0 + 5);
  assert.equal(run.score, 55);
}

// Test 3: Rút thẻ xuất hiện đúng sau câu 5, 10, 15 (không xuất hiện ở câu 1..4 hay câu 20)
{
  const run = createRun({ questions: makeMockQuestions(20), cards: db.cards, config: db.gameConfig, seed: 'test-seed-3' });
  const drawPoints = [];
  for (let i = 0; i < 20; i++) {
    const q = getCurrentQuestion(run);
    answer(run, q.answer);
    if (needsCardDraw(run)) {
      drawPoints.push(i + 1);
      const choices = prepareCardDraw(run);
      assert.equal(choices.length, 3, 'Mỗi lần rút phải có 3 thẻ');
      const beforeTotal = run.charges.simulation + run.charges.bayes;
      pickCard(run, 0, 'simulation');
      const afterTotal = run.charges.simulation + run.charges.bayes;
      assert.ok(afterTotal >= beforeTotal, 'Chọn thẻ phải cộng hoặc giữ đầy lượt');
    }
    nextQuestion(run);
  }
  assert.deepEqual(drawPoints, [5, 10, 15]);
  assert.equal(isOver(run), true);
  const sum = summary(run);
  assert.equal(sum.correctCount, 20);
  assert.equal(sum.cardsDrawn.length, 3);
}

// Test 4: Sai 3 câu mất hết 3 mạng và kết thúc run ngay
{
  const run = createRun({ questions: makeMockQuestions(20), cards: db.cards, config: db.gameConfig, seed: 'test-seed-4' });
  for (let i = 0; i < 3; i++) {
    const fb = answer(run, 'A'); // sai
    assert.equal(fb.correct, false);
    assert.equal(fb.gained, 0);
    if (i < 2) nextQuestion(run);
  }
  assert.equal(run.lives, 0);
  assert.equal(isOver(run), true);
  assert.equal(needsCardDraw(run), false, 'Hết mạng thì không rút thẻ');
}

console.log('ALL QUIZ ENGINE TESTS PASSED (4/4 suites)');
