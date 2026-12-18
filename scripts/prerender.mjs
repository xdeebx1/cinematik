// Static generation: writes one real HTML file per route into dist/, each carrying its own
// title, description, canonical, og/twitter tags and JSON-LD. The body stays the app shell,
// so the design and behaviour are untouched and React takes over on load.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { metaFor, SITE } from '../src/seo.js';
import { A, F, S, P } from '../src/data.js';

const AM = Object.fromEntries(A.map(x => [x.id, x]));
const DIST = new URL('../dist/', import.meta.url).pathname;
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const STATIC = `    <meta name="theme-color" content="#8f2418" />
    <meta name="author" content="المهندس أحمد ديب" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="سينماتيك" />
    <meta name="application-name" content="سينماتيك" />
`;

function head(route, id, eraTitle) {
  if (route === 'map') {
    const who = A.find(x => x.id === id);
    const nm = who ? who.ar : 'خريطة العلاقات';
    return `    <title>خريطة ${esc(nm)} — سينماتيك</title>\n    <meta name="description" content="خريطة علاقات ${esc(nm)} في أرشيف سينماتيك." />\n    <meta name="robots" content="noindex, follow" />\n    <link rel="canonical" href="${SITE}/faces" />\n${STATIC}`;
  }
  if (route === 'filter') {
    const parent = id === '/artists/' ? '/artists' : '/works';
    const label = parent === '/artists' ? 'الوجوه' : 'الأعمال';
    return `    <title>${label} — سينماتيك</title>
    <meta name="description" content="${label} في أرشيف سينماتيك." />
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${SITE}${parent}" />
${STATIC}`;
  }
  const m = metaFor(route, id, eraTitle);
  // a per-artist share card when one exists; otherwise the site-wide image stays
  if (route === 'artist' && !existsSync(join(process.cwd(), 'public', 'images', 'share', `artist-${id}.jpg`))) {
    m.image = `${SITE}/og-image.png`;
  }
  const ld = m.ld || { '@context': 'https://schema.org', '@type': 'WebPage', name: m.title, description: m.desc, url: m.canonical, inLanguage: 'ar' };
  return `    <title>${esc(m.title)}</title>
    <meta name="description" content="${esc(m.desc)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${esc(m.canonical)}" />
    <meta property="og:type" content="${esc(m.type)}" />
    <meta property="og:locale" content="ar_EG" />
    <meta property="og:site_name" content="سينماتيك — Egyptian Golden Age" />
    <meta property="og:title" content="${esc(m.title)}" />
    <meta property="og:description" content="${esc(m.desc)}" />
    <meta property="og:url" content="${esc(m.canonical)}" />
    <meta property="og:image" content="${esc(m.image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${route === 'artist' && AM[id] ? esc(`${AM[id].ar} — سينماتيك`) : 'سينماتيك — أرشيف الغناء والسينما المصرية'}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(m.title)}" />
    <meta name="twitter:description" content="${esc(m.desc)}" />
    <meta name="twitter:image" content="${esc(m.image)}" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>
${STATIC}`;
}

const pages = [
  ['/', 'home'],
  ['/artists', 'artists'],
  ['/works', 'works'],
  ['/timeline', 'timeline'],
  ['/about', 'about'],
  ['/sources', 'sources'],
  ['/search', 'search'],
  ['/faces', 'faces'],
  ['/hakawati', 'hakawati'],
];
for (const a of A) pages.push([`/artist/${a.id}`, 'artist', a.id]);
for (const f of F) pages.push([`/film/${f.id}`, 'film', f.id]);
for (const p of P) pages.push([`/play/${p.id}`, 'play', p.id]);
for (const s of S) pages.push([`/song/${s.id}`, 'song', s.id]);
const years = [...new Set([1927, 1940, 1960])];
for (const y of years) pages.push([`/timeline/${y}`, 'timeline', String(y)]);
// relationship map, one page per artist: real URLs, but not separate search results
for (const a of A) pages.push([`/map/${a.id}`, 'map', a.id]);

// filter variants: real URLs the app uses, but not separate search results
const FILTERS = [['/artists/', ['all', 'sing', 'act', 'dir', 'comp', 'lyr']], ['/works/', ['all', 'film', 'play', 'song']]];
for (const [base, vals] of FILTERS) for (const v of vals) pages.push([base + v, 'filter', base]);

const MARK = /<!--seo-head-->[\s\S]*?<!--\/seo-head-->/;
if (!MARK.test(template)) {
  console.error('prerender: the <!--seo-head--> ... <!--/seo-head--> markers were not found in dist/index.html.');
  console.error('prerender: refusing to write pages that would all carry the home metadata.');
  process.exit(1);
}

let n = 0;
for (const [path, route, id] of pages) {
  const eraTitle = route === 'timeline' && id ? `عصر ${id}` : null;
  const html = template.replace(MARK, `<!--seo-head-->\n${head(route, id, eraTitle)}    <!--/seo-head-->`);
  const file = path === '/' ? join(DIST, 'index.html') : join(DIST, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  n++;
}
// SPA fallback page for unknown paths
writeFileSync(join(DIST, '404.html'), template.replace(MARK, `<!--seo-head-->\n    <title>غير موجود — سينماتيك</title>\n    <meta name="description" content="الصفحة غير موجودة على سينماتيك." />\n    <meta name="robots" content="noindex, follow" />\n    <!--/seo-head-->`));
console.log(`prerendered ${n} pages`);
