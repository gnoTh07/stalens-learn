// Script xây dựng dữ liệu bài giảng 2 chế độ + gắn thẻ Smart Wiki [[id|label]]
// Chạy:
//   node scripts/build-lessons.mjs                  (build & merge vào db.json; thoát 1 nếu thiếu realLife)
//   node scripts/build-lessons.mjs --report-missing (xuất data/real-life.missing.json các block chưa có realLife)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const FORMAL_PATH = path.join(ROOT, 'docs', 'source', 'baigiang.md');
const EVERYDAY_PATH = path.join(ROOT, 'docs', 'source', 'baigiang_doithuong.md');
const GLOSSARY_PATH = path.join(ROOT, 'data', 'glossary.json');
const REAL_LIFE_PATH = path.join(ROOT, 'data', 'real-life.json');
const MISSING_PATH = path.join(ROOT, 'data', 'real-life.missing.json');
const OUT_LESSONS_PATH = path.join(ROOT, 'data', 'lessons.json');
const DB_PATH = path.join(ROOT, 'db.json');

const REPORT_MISSING = process.argv.includes('--report-missing');

// Tách file markdown thành map 14 bài theo heading `# Bài N: ...`
function splitLessons(mdText) {
  const lines = mdText.replace(/\r\n/g, '\n').split('\n');
  const lessons = new Map();
  let current = null;

  for (const line of lines) {
    const m = line.match(/^#\s+Bài\s+(\d+)\s*:\s*(.+)$/i);
    if (m) {
      const id = Number(m[1]);
      current = { id, title: `Bài ${id}: ${m[2].trim()}`, lines: [] };
      lessons.set(id, current);
      continue;
    }
    if (current) {
      current.lines.push(line);
    }
  }
  return lessons;
}

// Tách 1 bài thành các section theo heading cấp 2 (`## ...`)
function splitSections(lessonId, lines) {
  const sections = [];
  let currentKey = `${lessonId}.0`;
  let currentTitle = 'Mở đầu';
  let currentLines = [];
  let unnumberedIdx = 0;

  const flush = () => {
    const body = currentLines.join('\n').trim();
    if (body.length > 0 || currentKey !== `${lessonId}.0`) {
      sections.push({
        key: currentKey,
        title: currentTitle,
        md: body
      });
    }
  };

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      flush();
      const rawTitle = h2[1].trim();
      const numMatch = rawTitle.match(/^(\d+(?:\.\d+)+)\.?/);
      if (numMatch) {
        currentKey = numMatch[1];
      } else {
        unnumberedIdx += 1;
        currentKey = `${lessonId}.x${unnumberedIdx}`;
      }
      currentTitle = rawTitle;
      currentLines = [];
      continue;
    }
    currentLines.push(line);
  }
  flush();
  return sections;
}

// Nhận diện nhãn bắt đầu block trong section
function detectBlockStart(line) {
  const trimmed = line.trim();
  if (/^###\s+(Bài tập về nhà|Kiểm tra 5 phút)/i.test(trimmed)) {
    return { type: 'exercise', label: trimmed.replace(/^###\s+/, '').trim() };
  }
  const clean = trimmed.replace(/^[*+-]\s+/, '');
  const m = clean.match(/^\*\*([^*]+?)\*\*(.*)$/);
  if (!m) return null;
  const label = m[1].replace(/:$/, '').trim();
  const rest = m[2].trim();
  const lower = label.toLowerCase();

  // Bỏ qua dòng tiêu đề rỗng chỉ có "**Ví dụ:**" hoặc "**Các hệ quả:**" không kèm nội dung
  if (rest === '' && (lower === 'ví dụ' || lower === 'các hệ quả')) return null;

  if (lower.startsWith('định nghĩa')) return { type: 'definition', label };
  if (
    lower.startsWith('định lí') ||
    lower.startsWith('định lý') ||
    lower.startsWith('công thức') ||
    lower.startsWith('quy tắc') ||
    lower.startsWith('hệ quả') ||
    lower.startsWith('tính chất') ||
    lower.startsWith('các hệ quả')
  ) {
    return { type: 'theorem', label };
  }
  if (lower.startsWith('ví dụ')) return { type: 'example', label };
  return null;
}

function normalizeLabel(label) {
  return String(label || '')
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Tách section markdown thành danh sách block (intro, definition, theorem, example, exercise)
function splitBlocks(md, anchorId) {
  const lines = md.split('\n');
  const blocks = [];
  let cur = { type: 'intro', label: 'Giới thiệu', lines: [] };
  let blockCounter = 0;

  const flush = () => {
    const content = cur.lines.join('\n').trim();
    if (!content) return;
    if (cur.type === 'intro') {
      blocks.push({ blockId: `${anchorId}-intro`, type: 'intro', label: cur.label, formalMd: content });
    } else {
      blockCounter += 1;
      blocks.push({
        blockId: `${anchorId}-b${blockCounter}`,
        type: cur.type,
        label: cur.label,
        formalMd: content
      });
    }
  };

  for (const line of lines) {
    const start = detectBlockStart(line);
    if (start) {
      flush();
      cur = { type: start.type, label: start.label, lines: [line] };
      continue;
    }
    cur.lines.push(line);
  }
  flush();
  return blocks;
}

function tokenizeWords(text) {
  return new Set(
    String(text || '')
      .toLowerCase()
      .replace(/\$[^$]*\$/g, ' ')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 1)
  );
}

function jaccardSimilarity(a, b) {
  const sa = tokenizeWords(a);
  const sb = tokenizeWords(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let inter = 0;
  for (const w of sa) if (sb.has(w)) inter++;
  return inter / (sa.size + sb.size - inter);
}

// Cố gắng trích xuất đoạn liên hệ đời thường từ section everyday tương ứng
function extractRealLifeFromEveryday(formalBlock, formalSectionMd, everydaySectionMd) {
  if (!everydaySectionMd) return null;
  const evBlocks = splitBlocks(everydaySectionMd, 'tmp');
  const formalParas = formalSectionMd.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  const targetNorm = normalizeLabel(formalBlock.label);
  const targetShort = targetNorm.split(' ').slice(0, 3).join(' ');

  // Tìm block tương ứng trong bản đời thường
  const matchIdx = evBlocks.findIndex((b) => {
    if (b.type !== formalBlock.type) return false;
    const norm = normalizeLabel(b.label);
    return norm === targetNorm || (targetShort.length >= 4 && norm.startsWith(targetShort));
  });

  if (matchIdx === -1) return null;

  const candidateTexts = [];
  const matchedBlock = evBlocks[matchIdx];

  // 1. Lấy các khối blockquote (`> ...`) nằm trong block đời thường
  const quoteMatches = matchedBlock.formalMd.match(/(?:^>.*(?:\n|$))+/gm) || [];
  for (const q of quoteMatches) {
    const cleaned = q.replace(/^>\s?/gm, '').trim();
    if (cleaned.length >= 25) candidateTexts.push(cleaned);
  }

  // 2. Lấy các đoạn văn trong block đời thường (hoặc đoạn ngay trước nó nếu là intro/đoạn dẫn) không trùng với bản formal
  const blockParas = matchedBlock.formalMd.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  for (const p of blockParas) {
    if (p.startsWith('>') || p.startsWith('$$') || p.startsWith('#')) continue;
    if (p.length < 35) continue;
    const maxSim = Math.max(0, ...formalParas.map((fp) => jaccardSimilarity(p, fp)));
    if (maxSim < 0.45 && !candidateTexts.includes(p)) {
      // Chỉ nhận nếu có dấu hiệu diễn giải đời thường (ngoặc đơn mẹo, từ gợi mở)
      if (/đời thường|thực tế|hiểu nôm na|tưởng tượng|giống như|shopee|gmail|trà sữa|xúc xắc|mẹo|chiêu|bánh pizza|phiên tòa|nồi canh/i.test(p)) {
        candidateTexts.push(p);
      }
    }
  }

  if (candidateTexts.length === 0) return null;
  return {
    md: candidateTexts.slice(0, 2).join('\n\n'),
    source: 'doithuong'
  };
}

// Chèn cú pháp [[id|chữ gốc]] an toàn: bảo vệ math/code, bỏ qua heading, chỉ lần xuất hiện đầu trong mỗi section
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildGlossaryMatchers(glossary) {
  const entries = [];
  for (const g of glossary) {
    const candidates = [g.term, ...(g.aliases || [])];
    for (const raw of candidates) {
      const phrase = String(raw || '').trim();
      // Bỏ qua ký hiệu ngắn hoặc ký hiệu toán (chỉ lấy cụm chữ có ít nhất 3 ký tự chữ cái)
      if (phrase.length < 3) continue;
      if (!/[\p{L}]{3,}/u.test(phrase)) continue;
      if (/^[A-Z0-9()σ²]+$/u.test(phrase)) continue;
      entries.push({ id: g.id, phrase });
    }
  }
  // Ưu tiên cụm từ dài trước để tránh khớp lồng nhau
  entries.sort((a, b) => b.phrase.length - a.phrase.length);
  return entries.map((e) => ({
    ...e,
    regex: new RegExp(`(?<![\\p{L}\\p{N}])(${escapeRegex(e.phrase)})(?![\\p{L}\\p{N}])`, 'iu')
  }));
}

function annotateWikiInMarkdown(md, matchers, seenIds = new Set()) {
  if (!md) return md;

  // Tách và bảo vệ toàn bộ math ($$...$$, $...$), inline code (`...`) và thẻ [[...]] đã có
  const placeholders = [];
  const hold = (m) => {
    const idx = placeholders.length;
    placeholders.push(m);
    return `\uE100H${idx}\uE101`;
  };

  let protectedText = md
    .replace(/\$\$[\s\S]*?\$\$/g, hold)
    .replace(/`[^`\n]+`/g, hold)
    .replace(/(?<!\\)\$(?!\$)([^$\n]+?)(?<!\\)\$/g, hold)
    .replace(/\[\[[^\]]+\]\]/g, hold);

  // Xử lý từng dòng để bỏ qua heading (`# ...`)
  const lines = protectedText.split('\n');
  const outLines = lines.map((line) => {
    if (/^\s*#{1,6}\s+/.test(line)) return line;
    let cur = line;
    for (const m of matchers) {
      if (seenIds.has(m.id)) continue;
      // Bảo vệ tạm các [[...]] vừa chèn trên cùng dòng
      const inlineHolds = [];
      let temp = cur.replace(/\[\[[^\]]+\]\]/g, (tag) => {
        const k = inlineHolds.length;
        inlineHolds.push(tag);
        return `\uE102T${k}\uE103`;
      });
      if (m.regex.test(temp)) {
        temp = temp.replace(m.regex, (matched) => {
          seenIds.add(m.id);
          return `[[${m.id}|${matched}]]`;
        });
        cur = temp.replace(/\uE102T(\d+)\uE103/g, (_, k) => inlineHolds[Number(k)]);
      }
    }
    return cur;
  });

  return outLines.join('\n').replace(/\uE100H(\d+)\uE101/g, (_, idx) => placeholders[Number(idx)]);
}

function main() {
  const formalRaw = fs.readFileSync(FORMAL_PATH, 'utf8');
  const everydayRaw = fs.readFileSync(EVERYDAY_PATH, 'utf8');
  const glossary = JSON.parse(fs.readFileSync(GLOSSARY_PATH, 'utf8'));
  const realLifeMap = fs.existsSync(REAL_LIFE_PATH)
    ? JSON.parse(fs.readFileSync(REAL_LIFE_PATH, 'utf8'))
    : {};

  // Kiểm tra tính toàn vẹn của glossary relatedIds
  const glossaryIds = new Set(glossary.map((g) => g.id));
  for (const g of glossary) {
    for (const rid of g.relatedIds || []) {
      if (!glossaryIds.has(rid)) {
        console.error(`Lỗi glossary: thuật ngữ "${g.id}" tham chiếu relatedId không tồn tại "${rid}"`);
        process.exit(1);
      }
    }
  }

  const matchers = buildGlossaryMatchers(glossary);
  const formalLessons = splitLessons(formalRaw);
  const everydayLessons = splitLessons(everydayRaw);

  if (formalLessons.size !== 14 || everydayLessons.size !== 14) {
    console.error(`Kỳ vọng 14 bài giảng, nhận được formal=${formalLessons.size}, everyday=${everydayLessons.size}`);
    process.exit(1);
  }

  const warnings = [];
  const missingBlocks = [];
  let totalSections = 0;
  let matchedSections = 0;
  let countDoithuong = 0;
  let countAuthored = 0;
  let countMissing = 0;

  const builtLessons = [];

  for (let id = 1; id <= 14; id++) {
    const fLesson = formalLessons.get(id);
    const eLesson = everydayLessons.get(id);
    const fSections = splitSections(id, fLesson.lines);
    const eSections = splitSections(id, eLesson.lines);
    const eMap = new Map(eSections.map((s) => [s.key, s]));
    const fKeys = new Set(fSections.map((s) => s.key));

    for (const es of eSections) {
      if (!fKeys.has(es.key) && es.key !== `${id}.0`) {
        warnings.push(`Bài ${id}: mục "${es.key}" (${es.title}) chỉ có ở bản đời thường, không có ở bản học thuật.`);
      }
    }

    const builtSections = [];
    for (const fsSec of fSections) {
      totalSections++;
      const esSec = eMap.get(fsSec.key);
      if (esSec) {
        matchedSections++;
      } else if (fsSec.key !== `${id}.0`) {
        warnings.push(`Bài ${id}: mục "${fsSec.key}" (${fsSec.title}) chỉ có ở bản học thuật, không tìm thấy cặp đời thường.`);
      }

      const anchorId = `bai-${id}-${fsSec.key.replaceAll('.', '-')}`;
      const rawBlocks = splitBlocks(fsSec.md, anchorId);

      // Gắn thẻ Smart Wiki (đếm lần xuất hiện đầu riêng cho bản formal và everyday trong mỗi section)
      const formalSeen = new Set();
      const everydaySeen = new Set();

      const annotatedFormalMd = annotateWikiInMarkdown(fsSec.md, matchers, new Set());
      const annotatedEverydayMd = annotateWikiInMarkdown(esSec ? esSec.md : fsSec.md, matchers, everydaySeen);

      const builtBlocks = rawBlocks.map((blk) => {
        const blockFormalMd = annotateWikiInMarkdown(blk.formalMd, matchers, formalSeen);
        if (blk.type === 'intro') {
          return {
            blockId: blk.blockId,
            type: blk.type,
            label: blk.label,
            formalMd: blockFormalMd,
            realLife: null
          };
        }

        let realLife = extractRealLifeFromEveryday(blk, fsSec.md, esSec ? esSec.md : '');
        if (realLife) {
          countDoithuong++;
        } else if (realLifeMap[blk.blockId]?.md) {
          realLife = { md: realLifeMap[blk.blockId].md, source: 'authored' };
          countAuthored++;
        } else {
          countMissing++;
          missingBlocks.push({
            blockId: blk.blockId,
            lessonId: id,
            sectionKey: fsSec.key,
            sectionTitle: fsSec.title,
            type: blk.type,
            label: blk.label,
            excerpt: blk.formalMd.slice(0, 220)
          });
        }

        if (realLife) {
          realLife = {
            ...realLife,
            md: annotateWikiInMarkdown(realLife.md, matchers, new Set())
          };
        }

        return {
          blockId: blk.blockId,
          type: blk.type,
          label: blk.label,
          formalMd: blockFormalMd,
          realLife
        };
      });

      builtSections.push({
        key: fsSec.key,
        anchorId,
        title: fsSec.title,
        everydayTitle: esSec ? esSec.title : fsSec.title,
        formalMd: annotatedFormalMd,
        everydayMd: annotatedEverydayMd,
        blocks: builtBlocks
      });
    }

    builtLessons.push({
      id,
      title: fLesson.title,
      everydayTitle: eLesson.title,
      summary: builtSections
        .filter((s) => !s.key.endsWith('.0'))
        .map((s) => s.title.replace(/^\d+(?:\.\d+)+\.?\s*/, ''))
        .slice(0, 4)
        .join(' · '),
      sections: builtSections
    });
  }

  console.log('=== BÁO CÁO BUILD BÀI GIẢNG ===');
  console.log(`Số bài giảng: ${builtLessons.length}/14`);
  console.log(`Số section ghép cặp: ${matchedSections}/${totalSections} (${Math.round((matchedSections / totalSections) * 100)}%)`);
  console.log(`Số block realLife: doithuong=${countDoithuong}, authored=${countAuthored}, missing=${countMissing}`);
  console.log(`Số thuật ngữ glossary: ${glossary.length}`);
  if (warnings.length > 0) {
    console.log(`Cảnh báo (${warnings.length}):`);
    for (const w of warnings) console.log(`  - ${w}`);
  }

  if (REPORT_MISSING) {
    fs.writeFileSync(MISSING_PATH, JSON.stringify(missingBlocks, null, 2), 'utf8');
    console.log(`Đã xuất danh sách block thiếu realLife tại data/real-life.missing.json (${missingBlocks.length} block).`);
    return;
  }

  if (countMissing > 0) {
    console.error(`Còn ${countMissing} block thiếu realLife! Chạy lại với --report-missing và bổ sung data/real-life.json.`);
    process.exit(1);
  }

  // Ghi data/lessons.json
  fs.writeFileSync(OUT_LESSONS_PATH, JSON.stringify(builtLessons, null, 2), 'utf8');

  // Merge vào db.json
  const db = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  db.lessons = builtLessons;
  db.glossary = glossary;
  db.meta = {
    ...(db.meta || {}),
    seedVersion: (db.meta?.seedVersion || 1) + 1,
    updatedAt: new Date().toISOString()
  };
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
  console.log('Đã ghi data/lessons.json và đồng bộ lessons + glossary vào db.json thành công!');
}

main();
