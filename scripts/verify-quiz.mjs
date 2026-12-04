// Script xác minh ngân hàng câu hỏi (data/quiz-seed.json):
// 1. Kiểm tra schema, id duy nhất, 4 phương án A-D, answer hợp lệ, sectionKey khớp data/lessons.json
// 2. Kiểm tra phủ đủ 14 bài (>= 4 câu/bài), mỗi câu có simulation hoặc bayesHint, >= 40% có bayesHint
// 3. Với mọi câu có simulation: chạy mô phỏng 100.000 lần (seed cố định), sai lệch |estimate - expected| <= 0.01
// 4. Nếu đáp án đúng là 1 con số (vd "$0,0245$"): kiểm tra |số - expected| <= 0.0005
// 5. Khi truyền --write: merge quizQuestions vào db.json và tăng meta.seedVersion

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mulberry32 } from '../js/games/rng.js';
import { runSimulation } from '../js/games/simulators.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const QUIZ_PATH = path.join(ROOT, 'data', 'quiz-seed.json');
const LESSONS_PATH = path.join(ROOT, 'data', 'lessons.json');
const DB_PATH = path.join(ROOT, 'db.json');

const SHOULD_WRITE = process.argv.includes('--write');
const SIM_TRIALS = 100000;

function parseNumericAnswer(text) {
  const cleaned = String(text || '')
    .replaceAll('$', '')
    .replaceAll('\\%', '%')
    .replaceAll('\\approx', '')
    .replace(/\s+/g, '')
    .replaceAll(',', '.');
  if (/^-?\d+(\.\d+)?%$/.test(cleaned)) {
    return parseFloat(cleaned.slice(0, -1)) / 100;
  }
  if (/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return parseFloat(cleaned);
  }
  return null;
}

function main() {
  const questions = JSON.parse(fs.readFileSync(QUIZ_PATH, 'utf8'));
  const lessons = JSON.parse(fs.readFileSync(LESSONS_PATH, 'utf8'));
  const validSections = new Map();
  for (const l of lessons) {
    validSections.set(l.id, new Set(l.sections.map((s) => s.key)));
  }

  const errors = [];
  const seenIds = new Set();
  const perLesson = new Map();
  const perDiff = { 1: 0, 2: 0, 3: 0, 4: 0 };
  let simCount = 0;
  let bayesCount = 0;

  for (const q of questions) {
    const tag = `[${q.id || 'NO_ID'}]`;
    if (!q.id || seenIds.has(q.id)) errors.push(`${tag} ID thiếu hoặc trùng lặp.`);
    seenIds.add(q.id);

    if (!Number.isInteger(q.lessonId) || q.lessonId < 1 || q.lessonId > 14) {
      errors.push(`${tag} lessonId không hợp lệ: ${q.lessonId}`);
    } else {
      perLesson.set(q.lessonId, (perLesson.get(q.lessonId) || 0) + 1);
      if (!validSections.get(q.lessonId)?.has(q.sectionKey)) {
        errors.push(`${tag} sectionKey "${q.sectionKey}" không tồn tại trong Bài ${q.lessonId}`);
      }
    }

    if (![1, 2, 3, 4].includes(q.difficulty)) {
      errors.push(`${tag} difficulty phải từ 1 đến 4.`);
    } else {
      perDiff[q.difficulty]++;
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      errors.push(`${tag} Phải có đúng 4 đáp án A-D.`);
    } else {
      const ids = q.options.map((o) => o.id).join(',');
      if (ids !== 'A,B,C,D') errors.push(`${tag} Thứ tự option phải là A,B,C,D.`);
      if (!q.options.some((o) => o.id === q.answer)) errors.push(`${tag} Đáp án "${q.answer}" không nằm trong options.`);
    }

    if (!q.simulation && !q.bayesHint) {
      errors.push(`${tag} Phải có ít nhất một trong simulation hoặc bayesHint.`);
    }

    if (q.bayesHint) {
      bayesCount++;
      if (!q.bayesHint.clue || !q.bayesHint.explanation || !Array.isArray(q.bayesHint.eliminable) || q.bayesHint.eliminable.length === 0) {
        errors.push(`${tag} bayesHint thiếu clue, explanation hoặc eliminable.`);
      } else if (q.bayesHint.eliminable.includes(q.answer)) {
        errors.push(`${tag} bayesHint.eliminable chứa đáp án đúng "${q.answer}"!`);
      }
    }

    if (q.simulation) {
      simCount++;
      try {
        const rng = mulberry32(`verify-${q.id}`);
        const res = runSimulation(q.simulation, SIM_TRIALS, rng);
        const expected = Number(q.simulation.expected);
        if (!Number.isFinite(expected)) {
          errors.push(`${tag} simulation.expected không phải số.`);
        } else {
          const diff = Math.abs(res.estimate - expected);
          if (diff > 0.01) {
            errors.push(`${tag} Mô phỏng 100k lần lệch > 0.01: estimate=${res.estimate.toFixed(4)}, expected=${expected.toFixed(4)} (diff=${diff.toFixed(4)})`);
          }
          const ansOpt = q.options?.find((o) => o.id === q.answer);
          const ansNum = parseNumericAnswer(ansOpt?.text);
          if (ansNum !== null && Math.abs(ansNum - expected) > 0.0005) {
            errors.push(`${tag} Số trong đáp án (${ansNum}) lệch > 0.0005 so với expected (${expected}).`);
          }
        }
      } catch (err) {
        errors.push(`${tag} Lỗi chạy mô phỏng: ${err.message}`);
      }
    }
  }

  if (questions.length < 60) {
    errors.push(`Tổng số câu hỏi (${questions.length}) < 60.`);
  }
  for (let id = 1; id <= 14; id++) {
    const c = perLesson.get(id) || 0;
    if (c < 4) errors.push(`Bài ${id} chỉ có ${c} câu (yêu cầu >= 4).`);
  }
  const bayesPct = questions.length ? (bayesCount / questions.length) * 100 : 0;
  if (bayesPct < 40) {
    errors.push(`Tỉ lệ câu có bayesHint (${bayesPct.toFixed(1)}%) < 40%.`);
  }

  console.log('=== BÁO CÁO VERIFY NGÂN HÀNG CÂU HỎI ===');
  console.log(`Tổng số câu: ${questions.length}`);
  console.log(`Số câu có simulation (đã chạy 100k lần): ${simCount}`);
  console.log(`Số câu có bayesHint: ${bayesCount} (${bayesPct.toFixed(1)}%)`);
  console.log(`Phân bố độ khó (1..4): D1=${perDiff[1]}, D2=${perDiff[2]}, D3=${perDiff[3]}, D4=${perDiff[4]}`);
  console.log('Phân bố theo 14 bài:', Array.from({ length: 14 }, (_, i) => `B${i + 1}:${perLesson.get(i + 1) || 0}`).join(' '));

  if (errors.length > 0) {
    console.error(`\nPHÁT HIỆN ${errors.length} LỖI:`);
    for (const e of errors) console.error(' - ' + e);
    process.exit(1);
  }

  console.log('TẤT CẢ CÂU HỎI ĐẠT CHUẨN 100%!');

  if (SHOULD_WRITE) {
    const db = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    db.quizQuestions = questions;
    db.meta = {
      ...(db.meta || {}),
      seedVersion: (db.meta?.seedVersion || 1) + 1,
      updatedAt: new Date().toISOString()
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
    console.log('Đã merge quizQuestions vào db.json thành công!');
  }
}

main();
