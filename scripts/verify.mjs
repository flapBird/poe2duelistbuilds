// Post-build checks for the static output in dist/. Run by `npm run build`.
//
//   node scripts/verify.mjs
//
// Fails (exit code 1) when a page has broken internal links, more or fewer than one H1,
// missing SEO tags, duplicate ids, unparsable JSON-LD, words glued to inline tags, or an
// image without alt text. Guide pages must also keep their emblem and at least one diagram:
// both are written as raw HTML, which a Markdown processor change could drop without notice.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://poe2duelistbuilds.wiki';

const errors = [];
const fail = (file, message) => errors.push(`${relative(DIST, file)}: ${message}`);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(DIST);
const htmlFiles = files.filter((file) => file.endsWith('.html'));

/** dist path -> public URL path, following the `trailingSlash: 'always'` convention. */
const toUrl = (file) => {
  const rel = relative(DIST, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  return rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel}`;
};

const urlToFile = new Map(htmlFiles.map((file) => [toUrl(file), file]));

/** Resolves an internal href to a file in dist, or returns null. */
function resolveHref(href) {
  const url = new URL(href, SITE);
  if (url.origin !== SITE) return null;
  if (url.pathname.endsWith('/')) {
    return existsSync(join(DIST, url.pathname, 'index.html')) ? join(DIST, url.pathname, 'index.html') : null;
  }
  return existsSync(join(DIST, url.pathname)) ? join(DIST, url.pathname) : null;
}

const INLINE = 'a|abbr|b|bdi|bdo|cite|code|data|em|i|kbd|mark|q|s|small|span|strong|sub|sup|time|u';
/** `alt`, `alt=""` and `alt="text"` all count as present; only the last one describes the image. */
const hasAlt = (tag) => /\salt(?:=|(?=[\s>]))/.test(tag);
const describesImage = (tag) => /\salt="[^"]+"/.test(tag);
const gluedAfterClose = new RegExp(`</(?:${INLINE})>[A-Za-z0-9]`, 'g');
const gluedBeforeOpen = new RegExp(`[A-Za-z0-9]<(?:${INLINE})(?:\\s|>)`, 'g');

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const name = relative(DIST, file);

  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? '';
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
  // Decorative empty elements (icon dots, spacing) legitimately sit flush against text.
  const body = main
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '')
    .replace(new RegExp(`<(?:${INLINE})\\b[^>]*></(?:${INLINE})>`, 'g'), '');

  const h1s = main.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) fail(file, `expected exactly 1 <h1>, found ${h1s.length}`);

  for (const [label, pattern] of [
    ['<title>', /<title>[^<]+<\/title>/],
    ['meta description', /<meta name="description" content="[^"]+"/],
    ['OG image', /<meta property="og:image" content="[^"]+"/],
  ]) {
    if (!pattern.test(head)) fail(file, `missing ${label}`);
  }

  // A noindex page states no canonical: the 404 is served for arbitrary paths.
  const noIndex = /noindex/.test(head);
  if (!noIndex && !/<link rel="canonical" href="[^"]+"/.test(head)) fail(file, 'missing canonical link');

  if (!noIndex) {
    const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== SITE + toUrl(file)) fail(file, `canonical is ${canonical}, expected ${SITE + toUrl(file)}`);
  }

  const ids = [...main.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length) fail(file, `duplicate id(s): ${[...new Set(duplicates)].join(', ')}`);

  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(block[1]);
    } catch (error) {
      fail(file, `invalid JSON-LD: ${error.message}`);
    }
  }

  for (const match of body.matchAll(gluedAfterClose)) {
    const at = match.index;
    fail(file, `word glued after inline tag: "${body.slice(Math.max(0, at - 30), at + 30).replace(/\s+/g, ' ')}"`);
  }
  for (const match of body.matchAll(gluedBeforeOpen)) {
    const at = match.index;
    fail(file, `word glued before inline tag: "${body.slice(Math.max(0, at - 30), at + 30).replace(/\s+/g, ' ')}"`);
  }

  // Every image is described, and every image and social card URL resolves to a file.
  for (const tag of main.match(/<img\b[^>]*>/g) ?? []) {
    if (!hasAlt(tag)) fail(file, `<img> without alt attribute: ${tag.slice(0, 60)}`);
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (src && src.startsWith('/') && !resolveHref(src)) fail(file, `<img> points at a missing file: ${src}`);
  }
  // Analytics is injected at runtime behind a hostname check; a static third-party <script src>
  // here would fire on localhost and previews too.
  for (const tag of html.match(/<script[^>]*\ssrc="[^"]+"/g) ?? []) {
    if (!/\ssrc="\/_astro\//.test(tag)) fail(file, `third-party script shipped as a static tag: ${tag.slice(0, 80)}`);
  }
  if (!/window\.location\.hostname/.test(html)) fail(file, 'missing the analytics hostname guard');

  const ogImage = head.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (ogImage?.startsWith(SITE) && !resolveHref(ogImage.slice(SITE.length))) {
    fail(file, `OG image is missing from the output: ${ogImage}`);
  }

  const url = toUrl(file);
  if (url !== '/' && url !== '/404.html' && url !== '/privacy/') {
    const emblem = main.match(/<img\b[^>]*class="[^"]*head__emblem[^"]*"[^>]*>/)?.[0];
    if (!emblem) fail(file, 'guide page has no emblem in its header');
    else if (!describesImage(emblem)) fail(file, 'header emblem has empty alt text');
    if (!/<figure class="diagram/.test(main)) fail(file, 'guide page has no diagram figure');
  }

  for (const match of main.matchAll(/\shref="([^"]+)"/g)) {
    const href = match[1];
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [pathname, fragment] = href.split('#');
    let target = file;
    if (pathname) {
      target = resolveHref(pathname);
      if (!target) {
        fail(file, `broken internal link: ${href}`);
        continue;
      }
    }
    if (fragment && !new RegExp(`\\sid="${fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(readFileSync(target, 'utf8'))) {
      fail(file, `link ${href} points at a missing anchor`);
    }
  }
}

// Every indexable page must be in the sitemap, and nothing else may be.
const sitemapFiles = files.filter((file) => /sitemap-\d+\.xml$/.test(file));
if (!sitemapFiles.length) {
  fail(DIST, 'no sitemap-*.xml found');
} else {
  const listed = new Set(
    sitemapFiles.flatMap((file) => [...readFileSync(file, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])),
  );
  for (const [url, file] of urlToFile) {
    if (url === '/404.html') {
      if (listed.has(SITE + url)) fail(file, '404 page must not be in the sitemap');
      continue;
    }
    if (!listed.has(SITE + url)) fail(file, `missing from sitemap: ${SITE + url}`);
  }
  for (const url of listed) {
    if (!urlToFile.has(url.slice(SITE.length))) fail(DIST, `sitemap lists unknown url ${url}`);
  }
}

for (const required of ['robots.txt', 'favicon.svg', 'og/home.png']) {
  if (!existsSync(join(DIST, required))) fail(DIST, `missing ${required}`);
}

if (errors.length) {
  console.error(`\nverify: ${errors.length} problem(s)\n`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(`verify: ${htmlFiles.length} pages OK`);
