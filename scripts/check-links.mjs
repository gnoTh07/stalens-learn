// Kiểm tra tất cả liên kết nội bộ (href, src, pageUrl) trong .html và .js trỏ tới tệp tồn tại
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'source') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (/\.(html|js)$/i.test(entry.name)) acc.push(full);
  }
  return acc;
}

function stripQueryHash(url) {
  return url.split('?')[0].split('#')[0].trim();
}

function isExternalOrIgnored(u) {
  return (
    !u ||
    u.startsWith('http://') ||
    u.startsWith('https://') ||
    u.startsWith('#') ||
    u.startsWith('mailto:') ||
    u.startsWith('javascript:') ||
    u.includes('${')
  );
}

const files = walk(ROOT);
const broken = [];
let checked = 0;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const dir = path.dirname(file);

  if (file.endsWith('.html')) {
    const regex = /(?:href|src)="([^"]+)"/g;
    let m;
    while ((m = regex.exec(content)) !== null) {
      const raw = m[1];
      if (isExternalOrIgnored(raw)) continue;
      const clean = stripQueryHash(raw);
      if (!clean) continue;
      checked++;
      const target = path.resolve(dir, clean);
      if (!fs.existsSync(target)) {
        broken.push({ file: path.relative(ROOT, file), ref: raw, resolved: path.relative(ROOT, target) });
      }
    }
  }

  if (file.endsWith('.js')) {
    const regex = /pageUrl\(\s*['"]([^'"]+)['"]\s*\)/g;
    let m;
    while ((m = regex.exec(content)) !== null) {
      const raw = m[1];
      if (isExternalOrIgnored(raw)) continue;
      const clean = stripQueryHash(raw);
      if (!clean) continue;
      checked++;
      const target = clean === 'index.html'
        ? path.join(ROOT, 'index.html')
        : path.join(ROOT, 'pages', clean);
      if (!fs.existsSync(target)) {
        broken.push({ file: path.relative(ROOT, file), ref: `pageUrl('${raw}')`, resolved: path.relative(ROOT, target) });
      }
    }
  }
}

console.log(`Đã kiểm tra ${checked} liên kết nội bộ trên ${files.length} tệp HTML/JS.`);
if (broken.length > 0) {
  console.error(`PHÁT HIỆN ${broken.length} LIÊN KẾT HỎNG:`);
  for (const b of broken) console.error(` - ${b.file}: ${b.ref} -> ${b.resolved}`);
  process.exit(1);
}
console.log('TẤT CẢ LIÊN KẾT NỘI BỘ ĐỀU HỢP LỆ!');
