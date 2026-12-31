(() => {
  const SKIP = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'CANVAS',
    'IFRAME', 'VIDEO', 'AUDIO', 'NAV'
  ]);

  const BLOCK = new Set([
    'ARTICLE', 'SECTION', 'MAIN', 'HEADER', 'FOOTER',
    'DIV', 'P', 'BR',
    'H1', 'H2', 'H3', 'H4', 'H5', 'H6',
    'UL', 'OL', 'LI',
    'TABLE', 'THEAD', 'TBODY', 'TFOOT', 'TR', 'TH', 'TD',
    'BLOCKQUOTE', 'PRE', 'HR',
    'FIGURE', 'FIGCAPTION',
    'DL', 'DT', 'DD'
  ]);

  const clean = s =>
    s
      .replace(/\u00a0/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n[ \t]+/g, '\n')
      .trim();

  const escapeText = s =>
    clean(s)
      .replace(/\\/g, '\\\\')
      .replace(/\*/g, '\\*')
      .replace(/_/g, '\\_')
      .replace(/`/g, '\\`');

  const visible = el => {
    if (!el || el.nodeType !== 1) return false;

    const style = getComputedStyle(el);

    return (
      style.display !== 'none' &&
      style.visibility !== 'hidden' &&
      parseFloat(style.opacity || 1) !== 0
    );
  };

  // Find the most likely content container.
  function findContentRoot() {
    const candidates = [
      'article',
      'main',
      '[role="main"]',
      '.article',
      '.post',
      '.post-content',
      '.article-content',
      '.entry-content',
      '.content',
      '#content',
      '#main'
    ];

    for (const selector of candidates) {
      const el = document.querySelector(selector);
      if (el && clean(el.innerText).length > 300) {
        return el;
      }
    }

    return document.body;
  }

  const root = findContentRoot();

  function inline(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return escapeText(node.nodeValue);
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return '';

    const el = node;

    if (SKIP.has(el.tagName) || !visible(el)) return '';

    const tag = el.tagName;

    if (tag === 'BR') return '\n';

    if (tag === 'A') {
      const text = clean([...el.childNodes].map(inline).join(' '));
      const href = el.href;

      if (!text) return '';

      return href
        ? `[${text}](${href})`
        : text;
    }

    if (tag === 'STRONG' || tag === 'B') {
      const text = clean([...el.childNodes].map(inline).join(''));
      return text ? `**${text}**` : '';
    }

    if (tag === 'EM' || tag === 'I') {
      const text = clean([...el.childNodes].map(inline).join(''));
      return text ? `*${text}*` : '';
    }

    if (tag === 'CODE') {
      const text = clean(el.textContent || '');
      return text ? `\`${text.replace(/`/g, '\\`')}\`` : '';
    }

    if (tag === 'IMG') {
      const alt = clean(el.alt || '');
      const src = el.src || '';

      if (!src) return '';

      return alt ? `![${alt}](${src})` : `![](${src})`;
    }

    return [...el.childNodes].map(inline).join('');
  }

  function convertTable(table) {
    const rows = [...table.querySelectorAll('tr')]
      .map(tr =>
        [...tr.children]
          .filter(cell => cell.tagName === 'TD' || cell.tagName === 'TH')
          .map(cell => clean(cell.innerText || '').replace(/\|/g, '\\|'))
      )
      .filter(row => row.length);

    if (!rows.length) return '';

    const width = Math.max(...rows.map(r => r.length));

    rows.forEach(row => {
      while (row.length < width) row.push('');
    });

    let md = '';

    md += `| ${rows[0].join(' | ')} |\n`;
    md += `| ${rows[0].map(() => '---').join(' | ')} |\n`;

    for (const row of rows.slice(1)) {
      md += `| ${row.join(' | ')} |\n`;
    }

    return md.trim();
  }

  function convert(node, depth = 0) {
    if (!node || node.nodeType !== Node.ELEMENT_NODE) return '';

    const el = node;

    if (SKIP.has(el.tagName) || !visible(el)) return '';

    const tag = el.tagName;

    // Headings
    if (/^H[1-6]$/.test(tag)) {
      const level = Number(tag.substring(1));
      const text = clean([...el.childNodes].map(inline).join(''));

      return text ? `\n\n${'#'.repeat(level)} ${text}\n\n` : '';
    }

    // Paragraph
    if (tag === 'P') {
      const text = clean([...el.childNodes].map(inline).join(''));
      return text ? `\n\n${text}\n\n` : '';
    }

    // Blockquote
    if (tag === 'BLOCKQUOTE') {
      const text = clean(el.innerText || '');
      if (!text) return '';

      return (
        '\n\n' +
        text
          .split('\n')
          .map(line => `> ${clean(line)}`)
          .filter(Boolean)
          .join('\n') +
        '\n\n'
      );
    }

    // Code blocks
    if (tag === 'PRE') {
      const code = (el.innerText || el.textContent || '').trim();

      if (!code) return '';

      const language =
        el.querySelector('code')?.className
          ?.match(/language-([a-zA-Z0-9_-]+)/)?.[1] || '';

      return `\n\n\`\`\`${language}\n${code}\n\`\`\`\n\n`;
    }

    // Horizontal rule
    if (tag === 'HR') {
      return '\n\n---\n\n';
    }

    // Tables
    if (tag === 'TABLE') {
      return `\n\n${convertTable(el)}\n\n`;
    }

    // Lists
    if (tag === 'UL' || tag === 'OL') {
      const items = [...el.children]
        .filter(x => x.tagName === 'LI')
        .map((li, i) => {
          const text = clean(
            [...li.childNodes]
              .filter(n =>
                n.nodeType === Node.TEXT_NODE ||
                (n.nodeType === Node.ELEMENT_NODE &&
                 !['UL', 'OL'].includes(n.tagName))
              )
              .map(n =>
                n.nodeType === Node.TEXT_NODE
                  ? escapeText(n.nodeValue)
                  : inline(n)
              )
              .join(' ')
          );

          const marker = tag === 'OL' ? `${i + 1}.` : '-';

          return text ? `${marker} ${text}` : '';
        })
        .filter(Boolean);

      return items.length ? `\n\n${items.join('\n')}\n\n` : '';
    }

    // Definition list
    if (tag === 'DL') {
      const parts = [];

      [...el.children].forEach(child => {
        const text = clean(child.innerText || '');

        if (!text) return;

        if (child.tagName === 'DT') {
          parts.push(`\n**${text}**`);
        } else if (child.tagName === 'DD') {
          parts.push(`: ${text}`);
        }
      });

      return parts.length ? `\n\n${parts.join('\n')}\n\n` : '';
    }

    // Figure
    if (tag === 'FIGURE') {
      return (
        '\n\n' +
        [...el.children]
          .map(child => convert(child, depth + 1))
          .join('') +
        '\n\n'
      );
    }

    // Generic block containers
    if (BLOCK.has(tag)) {
      const children = [...el.childNodes];

      // Avoid duplicating text from nested block elements.
      let output = '';

      for (const child of children) {
        if (child.nodeType === Node.TEXT_NODE) {
          const text = escapeText(child.nodeValue);

          if (text) {
            output += text + ' ';
          }
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          output += convert(child, depth + 1);
        }
      }

      return output;
    }

    return inline(el);
  }

  let markdown = convert(root);

  // Clean up excessive whitespace while preserving Markdown structure.
  markdown = markdown
    .replace(/\r/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();

  // Add page metadata.
  const title = clean(document.title || '');
  const url = location.href;

  const result =
`# ${title || 'Extracted Page'}

> Source: ${url}

${markdown}
`;

  // Copy to clipboard.
  navigator.clipboard?.writeText(result).catch(() => {});

  // Download Markdown.
  const blob = new Blob([result], {
    type: 'text/markdown;charset=utf-8'
  });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);

  const filename =
    (title || 'page')
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 100) + '.md';

  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(link.href), 1000);

  console.log(
    `%c✓ Extraction complete`,
    'color:#00c853;font-weight:bold;font-size:16px'
  );

  console.log(`Characters: ${result.length.toLocaleString()}`);
  console.log(`Downloaded: ${filename}`);
  console.log('Markdown has also been copied to your clipboard.');

  // Display result in console too.
  console.log('\n' + result);

  return result;
})();
