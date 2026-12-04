// Parser Markdown thuần (không cần thư viện ngoài), tương thích cả Node.js và trình duyệt
// Thứ tự xử lý an toàn để KHÔNG phá vỡ công thức LaTeX hay HTML:
// 1. Tách & giữ chỗ các khối $$...$$, inline $...$ và inline code `...`
// 2. Escape HTML
// 3. Chuyển cú pháp [[id]] hoặc [[id|label]] thành <button type="button" class="wiki-term" data-term-id="id">label</button>
// 4. Parse cấu trúc Markdown (heading, list lồng nhau, bảng, blockquote, đoạn văn, đậm/nghiêng)
// 5. Trả lại nguyên văn các khối math (KaTeX auto-render sẽ xử lý sau khi gắn vào DOM)

function escapeHtmlRaw(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function protectSegments(text) {
  const placeholders = [];
  const pushToken = (content, isCode = false) => {
    const idx = placeholders.length;
    placeholders.push({ content, isCode });
    return `\uE000SEG${idx}\uE001`;
  };

  // 1. Giữ chỗ khối $$...$$ (kể cả nhiều dòng)
  let out = text.replace(/\$\$[\s\S]*?\$\$/g, (m) => pushToken(m, false));

  // 2. Giữ chỗ inline code `...`
  out = out.replace(/`([^`\n]+)`/g, (_, code) => pushToken(`<code>${escapeHtmlRaw(code)}</code>`, true));

  // 3. Giữ chỗ inline math $...$ (tránh \$ và không khớp quá 1 dòng)
  out = out.replace(/(?<!\\)\$(?!\$)([^$\n]+?)(?<!\\)\$/g, (m) => pushToken(m, false));

  return { out, placeholders };
}

function restoreSegments(html, placeholders) {
  return html.replace(/\uE000SEG(\d+)\uE001/g, (_, idx) => {
    const seg = placeholders[Number(idx)];
    if (!seg) return '';
    return seg.isCode ? seg.content : seg.content;
  });
}

function formatInline(rawText, termMap = {}) {
  // Bảo vệ math & inline code trước khi escape HTML và thay [[id|label]]
  const { out, placeholders } = protectSegments(rawText);
  let s = escapeHtmlRaw(out);

  // Chuyển [[id|label]] hoặc [[id]] thành nút Wiki chuẩn ngữ nghĩa
  s = s.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/gi, (_, id, label) => {
    const cleanId = id.trim();
    const display = (label && label.trim()) || termMap[cleanId] || cleanId;
    return `<button type="button" class="wiki-term" data-term-id="${cleanId}">${display}</button>`;
  });

  // In đậm **...**
  s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
  // In nghiêng *...*
  s = s.replace(/(?<!\*)\*([^*\n]+?)\*(?!\*)/g, '<em>$1</em>');
  // Ngắt dòng bằng 2 dấu cách cuối dòng
  s = s.replace(/  \n/g, '<br>');

  return restoreSegments(s, placeholders);
}

function makeSubHeadingId(lessonId, text) {
  const m = text.match(/^(\d+(?:\.\d+)+)\.?/);
  if (!m || !lessonId) return '';
  return `bai-${lessonId}-${m[1].replaceAll('.', '-')}`;
}

export function renderMarkdown(md, { termMap = {}, lessonId = null } = {}) {
  if (!md) return '';

  // Chuẩn hóa line endings và gom các khối $$ nhiều dòng thành 1 dòng giữ chỗ trước khi tách dòng
  const normalized = String(md).replace(/\r\n/g, '\n');
  const mathBlocks = [];
  const withBlockPlaceholders = normalized.replace(/(^|\n)[ \t]*\$\$[\s\S]*?\$\$[ \t]*(?=\n|$)/g, (match, prefix) => {
    const idx = mathBlocks.length;
    mathBlocks.push(match.trim());
    return `${prefix}\uE002MATHBLK${idx}\uE003`;
  });

  const lines = withBlockPlaceholders.split('\n');
  const htmlParts = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === '') {
      i++;
      continue;
    }

    // Khối math display độc lập
    const mathBlkMatch = trimmed.match(/^\uE002MATHBLK(\d+)\uE003$/);
    if (mathBlkMatch) {
      htmlParts.push(`<div class="math-block">${mathBlocks[Number(mathBlkMatch[1])]}</div>`);
      i++;
      continue;
    }

    // Đường kẻ ngang ---
    if (/^-{3,}$/.test(trimmed)) {
      htmlParts.push('<hr>');
      i++;
      continue;
    }

    // Heading #..####
    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const text = hMatch[2].trim();
      const idAttr = level >= 3 ? makeSubHeadingId(lessonId, text) : '';
      htmlParts.push(`<h${level}${idAttr ? ` id="${idAttr}"` : ''}>${formatInline(text, termMap)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote > ...
    if (trimmed.startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      htmlParts.push(`<blockquote class="md-blockquote">${renderMarkdown(qLines.join('\n'), { termMap, lessonId })}</blockquote>`);
      continue;
    }

    // Bảng Markdown | a | b |
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
      const parseRow = (rowStr) =>
        rowStr
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseRow(lines[i]);
      i += 2; // bỏ qua dòng phân cách ---
      const bodyRows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        bodyRows.push(parseRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${formatInline(h, termMap)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${bodyRows.map((r) => `<tr>${r.map((c) => `<td>${formatInline(c, termMap)}</td>`).join('')}</tr>`).join('')}</tbody>`;
      htmlParts.push(`<div class="table-wrap md-table-wrap"><table class="data-table">${thead}${tbody}</table></div>`);
      continue;
    }

    // Danh sách không thứ tự (* hoặc -) hỗ trợ lồng nhau 2 dấu cách
    if (/^\s*[*+-]\s+/.test(line)) {
      const listItems = [];
      while (i < lines.length && (/^\s*[*+-]\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && listItems.length > 0))) {
        const m = lines[i].match(/^(\s*)[*+-]\s+(.*)$/);
        if (m) {
          listItems.push({ indent: m[1].length, text: m[2] });
        } else {
          // Dòng tiếp nối của mục trước (ví dụ công thức hoặc xuống dòng)
          listItems[listItems.length - 1].text += '\n' + lines[i].trim();
        }
        i++;
      }
      htmlParts.push(buildNestedList(listItems, 'ul', termMap, mathBlocks));
      continue;
    }

    // Danh sách có thứ tự (1. 2. ...)
    if (/^\s*\d+\.\s+/.test(line)) {
      const listItems = [];
      while (i < lines.length && (/^\s*\d+\.\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && listItems.length > 0))) {
        const m = lines[i].match(/^(\s*)\d+\.\s+(.*)$/);
        if (m) {
          listItems.push({ indent: m[1].length, text: m[2] });
        } else {
          listItems[listItems.length - 1].text += '\n' + lines[i].trim();
        }
        i++;
      }
      htmlParts.push(buildNestedList(listItems, 'ol', termMap, mathBlocks));
      continue;
    }

    // Đoạn văn thông thường
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^#{1,4}\s+/.test(lines[i].trim()) &&
      !/^-{3,}$/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>') &&
      !/^\s*[*+-]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^\uE002MATHBLK\d+\uE003$/.test(lines[i].trim()) &&
      !(lines[i].trim().startsWith('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1]))
    ) {
      pLines.push(lines[i]);
      i++;
    }
    const pText = pLines.join('\n').replace(/\uE002MATHBLK(\d+)\uE003/g, (_, idx) => mathBlocks[Number(idx)]);
    htmlParts.push(`<p>${formatInline(pText, termMap)}</p>`);
  }

  return htmlParts.join('\n');
}

function buildNestedList(items, tag, termMap, mathBlocks) {
  const renderText = (txt) => {
    const formatted = formatInline(txt, termMap);
    return formatted.replace(/\uE002MATHBLK(\d+)\uE003/g, (_, idx) => `<div class="math-block">${mathBlocks[Number(idx)]}</div>`);
  };

  let html = `<${tag} class="md-list">`;
  let prevIndent = items[0]?.indent ?? 0;
  let depth = 0;

  for (let idx = 0; idx < items.length; idx++) {
    const item = items[idx];
    if (item.indent > prevIndent) {
      html += `<${tag} class="md-list-sub"><li>${renderText(item.text)}`;
      depth++;
    } else if (item.indent < prevIndent) {
      while (depth > 0 && item.indent < prevIndent) {
        html += `</li></${tag}>`;
        depth--;
        prevIndent = item.indent;
      }
      html += `</li><li>${renderText(item.text)}`;
    } else {
      html += idx === 0 ? `<li>${renderText(item.text)}` : `</li><li>${renderText(item.text)}`;
    }
    prevIndent = item.indent;
  }

  while (depth > 0) {
    html += `</li></${tag}>`;
    depth--;
  }
  html += `</li></${tag}>`;
  return html;
}
