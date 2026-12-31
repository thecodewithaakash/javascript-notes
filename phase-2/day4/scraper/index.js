(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const log = (msg, color = '#00c853') =>
    console.log(`%c${msg}`, `color:${color};font-weight:bold`);

  const cleanUrl = url => {
    try {
      return new URL(url, location.href).href;
    } catch {
      return url;
    }
  };

  const filenameSafe = str =>
    (str || 'extracted-page')
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 100);

  log('Starting source extraction...');

  // =========================================================
  // HTML
  // =========================================================

  const htmlClone = document.documentElement.cloneNode(true);

  // Remove elements that don't contain useful source.
  htmlClone.querySelectorAll(
    'script, noscript'
  ).forEach(el => {
    // Keep scripts in HTML because they contain JS.
  });

  // Make HTML readable.
  const serializer = new XMLSerializer();
  let html = serializer.serializeToString(htmlClone);

  // XMLSerializer may produce an XML declaration-like format.
  html = html
    .replace(/^<\?xml[^>]*>\s*/i, '')
    .trim();

  // =========================================================
  // INLINE CSS
  // =========================================================

  const inlineCSS = [];

  document.querySelectorAll('style').forEach((style, index) => {
    inlineCSS.push(
`/* =========================================================
   INLINE STYLE #${index + 1}
   ========================================================= */

${style.textContent || ''}`
    );
  });

  // =========================================================
  // EXTERNAL CSS
  // =========================================================

  const externalCSS = [];

  const cssLinks = [
    ...document.querySelectorAll(
      'link[rel="stylesheet"][href]'
    )
  ];

  for (let i = 0; i < cssLinks.length; i++) {
    const link = cssLinks[i];
    const url = cleanUrl(link.href);

    log(`Fetching CSS ${i + 1}/${cssLinks.length}: ${url}`, '#64b5f6');

    try {
      const response = await fetch(url, {
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const css = await response.text();

      externalCSS.push(
`/* =========================================================
   EXTERNAL CSS
   URL: ${url}
   ========================================================= */

${css}`
      );
    } catch (err) {
      externalCSS.push(
`/* =========================================================
   EXTERNAL CSS - COULD NOT FETCH
   URL: ${url}
   ERROR: ${err.message}
   ========================================================= */`
      );
    }
  }

  // =========================================================
  // JAVASCRIPT
  // =========================================================

  const inlineJS = [];
  const externalJS = [];

  const scripts = [...document.querySelectorAll('script')];

  for (let i = 0; i < scripts.length; i++) {
    const script = scripts[i];

    // External JS
    if (script.src) {
      const url = cleanUrl(script.src);

      log(`Fetching JS ${i + 1}/${scripts.length}: ${url}`, '#ffb300');

      try {
        const response = await fetch(url, {
          credentials: 'include'
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const js = await response.text();

        externalJS.push(
`/* =========================================================
   EXTERNAL JAVASCRIPT
   URL: ${url}
   ========================================================= */

${js}`
        );
      } catch (err) {
        externalJS.push(
`/* =========================================================
   EXTERNAL JAVASCRIPT - COULD NOT FETCH
   URL: ${url}
   ERROR: ${err.message}
   ========================================================= */`
        );
      }

      continue;
    }

    // Inline JS
    const content = script.textContent || '';

    if (content.trim()) {
      inlineJS.push(
`/* =========================================================
   INLINE JAVASCRIPT #${inlineJS.length + 1}
   ========================================================= */

${content}`
      );
    }
  }

  // =========================================================
  // INLINE EVENT HANDLERS
  // =========================================================

  const eventHandlers = [];

  document.querySelectorAll('*').forEach((el, index) => {
    [...el.attributes].forEach(attr => {
      if (/^on/i.test(attr.name)) {
        eventHandlers.push(
`/* Element #${index}
   Tag: ${el.tagName.toLowerCase()}
   Event: ${attr.name}
   */

${attr.name} = function(event) {
  ${attr.value}
};`
        );
      }
    });
  });

  // =========================================================
  // DOCUMENT INFO
  // =========================================================

  const title = document.title || 'Extracted Page';

  const metadata =
`/*
=============================================================
SOURCE EXTRACTION
=============================================================

Page:
${title}

URL:
${location.href}

Extracted:
${new Date().toISOString()}

HTML:
${html.length.toLocaleString()} characters

Inline CSS:
${inlineCSS.length} block(s)

External CSS:
${externalCSS.length} file(s)

Inline JS:
${inlineJS.length} block(s)

External JS:
${externalJS.length} file(s)

Inline event handlers:
${eventHandlers.length}

=============================================================
*/`;

  // =========================================================
  // CREATE COMPLETE OUTPUT
  // =========================================================

  const css =
`/* =========================================================
   CSS
   ========================================================= */

${inlineCSS.join('\n\n')}

${externalCSS.join('\n\n')}
`.trim();

  const js =
`/* =========================================================
   JAVASCRIPT
   ========================================================= */

${inlineJS.join('\n\n')}

${externalJS.join('\n\n')}

${eventHandlers.join('\n\n')}
`.trim();

  // =========================================================
  // COMBINED SOURCE
  // =========================================================

  const combined =
`${metadata}

<!-- ========================================================
     HTML
     ======================================================== -->

${html}


<!-- ========================================================
     CSS
     ======================================================== -->

${css}


<!-- ========================================================
     JAVASCRIPT
     ======================================================== -->

${js}
`;

  // =========================================================
  // CREATE ZIP-LIKE PROJECT FILES AS ONE HTML DOCUMENT
  // =========================================================

  const projectHTML = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>${title}</title>

<!-- Extracted CSS -->
<style>
${css}
</style>

</head>

<body>

${html
  .replace(/<!DOCTYPE[^>]*>/i, '')
  .replace(/<\/?(html|head|body)[^>]*>/gi, '')
}

<!-- Extracted JavaScript -->
<script>
${js}
</script>

</body>
</html>`;

  // =========================================================
  // DOWNLOAD HELPERS
  // =========================================================

  function download(content, filename, type) {
    const blob = new Blob([content], {
      type: type || 'text/plain;charset=utf-8'
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;

    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  const baseName = filenameSafe(title);

  // Download individual source files.
  download(
    html,
    `${baseName}.html`,
    'text/html;charset=utf-8'
  );

  await sleep(150);

  download(
    css,
    `${baseName}.css`,
    'text/css;charset=utf-8'
  );

  await sleep(150);

  download(
    js,
    `${baseName}.js`,
    'text/javascript;charset=utf-8'
  );

  await sleep(150);

  // Download everything combined.
  download(
    combined,
    `${baseName}-source.txt`,
    'text/plain;charset=utf-8'
  );

  await sleep(150);

  // Download reconstructed HTML.
  download(
    projectHTML,
    `${baseName}-reconstructed.html`,
    'text/html;charset=utf-8'
  );

  // =========================================================
  // COPY COMBINED SOURCE
  // =========================================================

  try {
    await navigator.clipboard.writeText(combined);
    log('✓ Combined source copied to clipboard');
  } catch {
    log(
      '⚠ Clipboard permission denied. Downloads were still created.',
      '#ff9800'
    );
  }

  // =========================================================
  // SUMMARY
  // =========================================================

  console.log('\n');
  log('✓ EXTRACTION COMPLETE');

  console.table({
    'HTML characters': html.length,
    'CSS characters': css.length,
    'JS characters': js.length,
    'Inline CSS blocks': inlineCSS.length,
    'External CSS files': externalCSS.length,
    'Inline JS blocks': inlineJS.length,
    'External JS files': externalJS.length,
    'Event handlers': eventHandlers.length
  });

  console.log(
    '%cFiles downloaded:',
    'font-weight:bold;color:#fff'
  );

  console.log(`  ${baseName}.html`);
  console.log(`  ${baseName}.css`);
  console.log(`  ${baseName}.js`);
  console.log(`  ${baseName}-source.txt`);
  console.log(`  ${baseName}-reconstructed.html`);

  console.log(
    '%cYou can also access the complete source with the returned value.',
    'color:#64b5f6'
  );

  return {
    html,
    css,
    js,
    combined,
    reconstructedHTML: projectHTML
  };
})();
