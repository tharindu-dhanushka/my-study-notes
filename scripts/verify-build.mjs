import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve('dist');
const base = '/my-study-notes/';
const origin = 'http://verify.local';
const site = process.env.SITE_URL || 'https://tharindu-dhanushka.github.io';
const read = (path) => readFileSync(path, 'utf8');
assert(existsSync(join(root, 'index.html')), 'Run npm run build first.');
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
  entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
);
const files = walk(root);
assert(!files.some((file) => /(?:^|[/\\])(?:\.env(?:\.[^/\\]*)?|node_modules|private|private-lectures|lecture-pdfs|private-pdfs)(?:[/\\]|$)|\.pdf$/i.test(file.slice(root.length + 1))),
  'Private material or dependencies found in production output');
const pages = files.filter((path) => path.endsWith('.html'));
const unescape = (value) => value.replaceAll('&amp;', '&').replaceAll('&#x26;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
const routeFile = (pathname) => {
  assert(pathname.startsWith(base), `URL is missing repository base: ${pathname}`);
  const path = resolve(root, decodeURIComponent(pathname.slice(base.length)));
  assert(path === root || path.startsWith(root + '\\') || path.startsWith(root + '/'), 'Path escaped dist');
  return existsSync(path) && statSync(path).isDirectory() ? join(path, 'index.html') : path;
};
const pageHtml = (slug = '') => read(routeFile(base + slug));
const ids = new Map(pages.map((file) => [file,
  new Set([...read(file).matchAll(/\bid="([^"]+)"/g)].map((match) => unescape(match[1]))),
]));
let references = 0;
for (const file of pages) {
  const relative = file.slice(root.length + 1).replaceAll('\\', '/');
  const url = new URL(base + relative.replace(/index\.html$/, ''), origin);
  const html = read(file);
  if (!file.endsWith('404.html')) {
    const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
    assert.equal(canonical, new URL(url.pathname, site).href,
      `Incorrect production canonical URL in ${relative}`);
  }
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = new URL(unescape(match[1]), url);
    if (target.origin !== origin) continue;
    const targetFile = routeFile(target.pathname);
    assert(existsSync(targetFile), `Broken link/asset in ${relative}: ${match[1]}`);
    if (target.hash && ids.has(targetFile)) {
      assert(ids.get(targetFile).has(decodeURIComponent(target.hash.slice(1))),
        `Broken heading anchor in ${relative}: ${match[1]}`);
    }
    references++;
  }
  for (const match of html.matchAll(/<a\b[^>]*\brel="(?:prev|next)"[^>]*>/g)) {
    const href = match[0].match(/\bhref="([^"]+)"/)?.[1];
    const category = url.pathname.match(/.*\/short-notes\/[^/]+\/(?:theory|practical|lessons)\//)?.[0];
    assert(category && href?.startsWith(category), `Pagination crosses a category in ${relative}`);
  }
  if (!file.endsWith('404.html')) {
    const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
    assert(header?.includes('<starlight-theme-select'), `Missing header theme selector in ${relative}`);
    for (const theme of ['dark', 'light', 'auto']) {
      assert(header.includes(`value="${theme}"`), `Missing header theme option in ${relative}: ${theme}`);
    }
    assert.match(header, /<option\b[^>]*value="auto"[^>]*>System<\/option>/,
      `System theme label missing in ${relative}`);
  }
}

// KaTeX and theme CSS must resolve their fonts/images within the deployed base.
for (const file of files.filter((path) => path.endsWith('.css'))) {
  const relative = file.slice(root.length + 1).replaceAll('\\', '/');
  const url = new URL(base + relative, origin);
  for (const match of read(file).matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)) {
    const target = new URL(match[1], url);
    if (target.origin !== origin) continue;
    assert(existsSync(routeFile(target.pathname)), `Broken CSS asset in ${relative}: ${match[1]}`);
  }
}
const sitemapIndex = read(join(root, 'sitemap-index.xml'));
assert(sitemapIndex.includes(`${site.replace(/\/$/, '')}${base}sitemap-0.xml`), 'Incorrect sitemap origin/base');
const sitemap = read(join(root, 'sitemap-0.xml'));
for (const [, location] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const target = new URL(unescape(location));
  assert.equal(target.origin, new URL(site).origin, 'Incorrect sitemap origin');
  assert(existsSync(routeFile(target.pathname)), `Broken sitemap page: ${location}`);
}

const subjects = [
  ['it-3113-kbs', 'IT 3113 - KBS', ['theory', 'practical']],
  ['it-3122-cs', 'IT 3122 - CS', ['lessons']],
  ['it-1233-mcc', 'IT 1233 - MCC', ['theory', 'practical']],
  ['it-3143-dip', 'IT 3143 - DIP', ['theory', 'practical']],
  ['it-3152-sqa', 'IT 3152 - SQA', ['lessons']],
  ['it-2133-awp', 'IT 2133 - AWP', ['practical']],
  ['it-2153-cg', 'IT 2153 - CG', ['theory']],
];
const home = pageHtml();
assert(home.includes('Your University Study and Revision Hub'));
assert(home.includes('Start Studying'));
const cards = [...home.matchAll(/<a class="subject-card" href="([^"]+)"/g)].map((match) => match[1]);
assert.deepEqual(cards, subjects.map(([slug]) => `${base}short-notes/${slug}/`), 'Subject cards/order differ');
for (const [slug, title, categories] of subjects) {
  const subject = pageHtml(`short-notes/${slug}/`);
  assert(subject.includes(title));
  for (const category of categories) {
    const url = `${base}short-notes/${slug}/${category}/`;
    assert(subject.includes(`href="${url}"`), `Missing category link ${url}`);
    const categoryPage = pageHtml(`short-notes/${slug}/${category}/`);
    const count = Number(categoryPage.match(/class="lesson-listing" data-lesson-count="(\d+)"/)?.[1]);
    assert(Number.isInteger(count), `Missing dynamic lesson count for ${slug}/${category}`);
    const rows = [...categoryPage.matchAll(/<a class="study-row" href="([^"]+)"/g)];
    assert.equal(rows.length, count, `Lesson count and list disagree for ${slug}/${category}`);
    assert.equal(categoryPage.includes('class="empty-lessons"'), count === 0,
      `Empty placeholder is incorrect for ${slug}/${category}`);
    for (const row of rows) {
      assert(row[1].startsWith(url) && row[1] !== url, 'Lesson row must link into its category');
    }
    assert(subject.includes(`data-category="${category}" data-lesson-count="${count}"`),
      `Subject and category counts disagree for ${slug}/${category}`);
    assert(categoryPage.includes(`href="${base}short-notes/${slug}/"`), 'Missing return to subject');
    assert(categoryPage.includes('aria-current="page"'), 'Missing active navigation indication');
    assert(categoryPage.includes('popovertarget="starlight__sidebar"'), 'Missing mobile navigation control');
  }
}
assert(unescape(pageHtml('past-papers/')).includes('Past Papers & Answers — Coming Soon'));
const demo = pageHtml('formatting-demo/');
for (const marker of ['<dl>', '<table>', 'starlight-aside--note', 'starlight-aside--tip',
  'starlight-aside--caution', 'expressive-code', 'Copy to clipboard', 'class="katex"',
  'katex-display', '<math ', '<img ', '<details>', 'Quick revision summary']) {
  assert(demo.includes(marker), `Missing rendered formatting: ${marker}`);
}
assert(!demo.includes('data-pagefind-body'), 'Formatting demo should be excluded from search');

// Exercise the shipped Pagefind JS/WASM and index with filesystem-backed fetch.
// This verifies search results and base paths without claiming browser UI coverage.
const originalFetch = globalThis.fetch;
try {
  globalThis.fetch = async (input) => {
    const url = new URL(String(input), origin);
    assert.equal(url.origin, origin);
    return new Response(readFileSync(routeFile(url.pathname)));
  };
  const { createInstance } = await import(pathToFileURL(join(root, 'pagefind/pagefind.js')));
  const search = await createInstance({ basePath: `${base}pagefind/`, baseUrl: base });
  for (const term of ['KBS', 'SQA', 'Coming Soon', 'Formatting demonstration']) {
    const result = await search.search(term);
    const data = await Promise.all(result.results.map((item) => item.data()));
    if (term !== 'Formatting demonstration') assert(data.length > 0, `No search results for ${term}`);
    for (const item of data) {
      assert(existsSync(routeFile(new URL(item.url, origin).pathname)), `Broken search result ${item.url}`);
      assert(!item.url.includes('/formatting-demo/'), 'Formatting demo was indexed');
    }
    if (term === 'KBS' || term === 'SQA') {
      assert(data.some((item) => item.meta.title.includes(term)), `Missing relevant result for ${term}`);
    }
  }
} finally {
  globalThis.fetch = originalFetch;
}

console.log(`Passed: ${pages.length} HTML pages, ${references} internal link/asset references, 7 ordered subjects, 10 categories, formatting, theme/menu markup, pagination boundaries, and production Pagefind searches.`);
console.log('Visual layout, theme switching, menu/search UI interactions, and clipboard behavior require browser testing.');
console.log('Passed: production canonical URLs, sitemap URLs, CSS font/image assets, and private-file exclusion.');
