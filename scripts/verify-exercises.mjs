// Script kiểm chứng 13 bài tập kiểm định giả thuyết (data/exercises-seed.json)
// Kiểm tra solveTest khớp expected.statistic (<= 0.01) & expected.reject, 5 câu hỏi hợp lệ, đủ 6 testType
// Truyền --write để merge exercises vào db.json và tăng meta.seedVersion

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalInv, tInv } from '../js/modules/distribution.js';
import { TEST_TYPES, solveTest, buildStepQuestions, gradeStep } from '../js/modules/hypothesis-engine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'data', 'exercises-seed.json');
const DB_PATH = path.join(ROOT, 'db.json');
const SHOULD_WRITE = process.argv.includes('--write');

// Kiểm tra nhanh độ chính xác hàm phân vị chuẩn và Student t so với bảng chuẩn
const z025 = normalInv(1 - 0.025);
const t05_20 = tInv(1 - 0.05, 20);
if (Math.abs(z025 - 1.96) > 0.002) {
  console.error(`Lỗi normalInv(0.975) = ${z025} (kỳ vọng ~1.960)`);
  process.exit(1);
}
if (Math.abs(t05_20 - 1.725) > 0.002) {
  console.error(`Lỗi tInv(0.95, 20) = ${t05_20} (kỳ vọng ~1.725)`);
  process.exit(1);
}

const exercises = JSON.parse(fs.readFileSync(SEED_PATH, 'utf8'));
const errors = [];
const seenIds = new Set();
const seenTypes = new Set();

for (const ex of exercises) {
  const tag = `[Ex #${ex.id}]`;
  if (seenIds.has(ex.id)) errors.push(`${tag} Trùng ID.`);
  seenIds.add(ex.id);
  seenTypes.add(ex.testType);

  let sol;
  try {
    sol = solveTest(ex);
  } catch (err) {
    errors.push(`${tag} Lỗi solveTest: ${err.message}`);
    continue;
  }

  const statDiff = Math.abs(sol.statistic - Number(ex.expected?.statistic));
  if (statDiff > 0.01) {
    errors.push(`${tag} statistic lệch > 0.01: tính=${sol.statistic.toFixed(4)}, expected=${ex.expected?.statistic}`);
  }
  if (sol.reject !== Boolean(ex.expected?.reject)) {
    errors.push(`${tag} reject không khớp: tính=${sol.reject}, expected=${ex.expected?.reject}`);
  }

  const steps = buildStepQuestions(ex, sol);
  if (steps.length !== 5) errors.push(`${tag} Phải sinh đúng 5 câu hỏi.`);

  for (const q of steps) {
    if (q.kind === 'mcq') {
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        errors.push(`${tag} Bước ${q.step} phải có 4 option.`);
      } else {
        const texts = new Set(q.options.map((o) => o.text));
        if (texts.size !== 4) errors.push(`${tag} Bước ${q.step} có option trùng lặp.`);
        if (!q.options.some((o) => o.id === q.answer)) errors.push(`${tag} Bước ${q.step} answer không nằm trong options.`);
      }
      if (!gradeStep(q, q.answer).correct) errors.push(`${tag} Bước ${q.step} gradeStep không chấm đúng đáp án chuẩn.`);
    } else if (q.kind === 'number') {
      if (!(q.tolerance > 0)) errors.push(`${tag} Bước ${q.step} thiếu tolerance.`);
      if (!gradeStep(q, String(q.answer).replace('.', ',')).correct) {
        errors.push(`${tag} Bước ${q.step} không nhận dấu phẩy thập phân.`);
      }
    }
  }
}

for (const t of Object.keys(TEST_TYPES)) {
  if (!seenTypes.has(t)) errors.push(`Thiếu dạng bài tập: ${t}`);
}

console.log('=== BÁO CÁO VERIFY BÀI TẬP KIỂM ĐỊNH ===');
console.log(`Tổng số bài: ${exercises.length} | Đủ ${seenTypes.size}/${Object.keys(TEST_TYPES).length} dạng bài`);
console.log(`Kiểm tra bảng phân vị: z(0.025)=${z025.toFixed(4)}, t(0.05;20)=${t05_20.toFixed(4)}`);

if (errors.length > 0) {
  console.error(`PHÁT HIỆN ${errors.length} LỖI:`);
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}

console.log('TẤT CẢ 13 BÀI TẬP KIỂM ĐỊNH ĐẠT CHUẨN 100%!');

if (SHOULD_WRITE) {
  const db = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  db.exercises = exercises;
  db.meta = {
    ...(db.meta || {}),
    seedVersion: (db.meta?.seedVersion || 1) + 1,
    updatedAt: new Date().toISOString()
  };
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
  console.log(`Đã merge ${exercises.length} exercises vào db.json (seedVersion=${db.meta.seedVersion})!`);
}
