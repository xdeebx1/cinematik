// Share cards: one 1200×630 image per artist for link previews (og:image / twitter:image).
// The portrait fills the left half full-bleed and dissolves into the paper; the name, the
// years/roles line, one line of description and the سينماتيك mark sit on the right.
// Written to public/images/share/artist-<id>.jpg — its own folder, nothing overwritten.
//
//   node scripts/share-cards.mjs                 # every artist that has a portrait
//   node scripts/share-cards.mjs --force         # rebuild cards that already exist
//   node scripts/share-cards.mjs --only halim,umm
import { readFileSync } from 'node:fs';
import { stat, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import puppeteer from 'puppeteer-core';
import { A } from '../src/data.js';

const ROOT = resolve(new URL('..', import.meta.url).pathname);
const PUBLIC = join(ROOT, 'public');
const OUT = join(PUBLIC, 'images', 'share');
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@300;400;600&display=swap';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

/* portraits: the same IMG map the pages use, so a card always shows the artist's own photo */
const mainSrc = readFileSync(join(ROOT, 'src', 'main.jsx'), 'utf8');
const IMG = {};
for (const m of mainSrc.matchAll(/'artist:([a-z0-9]+)':\s*\{\s*u:\s*'([^']+)'/g)) IMG[m[1]] = m[2];

const K = { sing: 'الغناء', act: 'التمثيل', dir: 'الإخراج', comp: 'التلحين', lyr: 'كتابة الكلمات' };
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* the two faces, fetched once and inlined, so a card never waits on the network */
let FONT_CSS = '';
async function loadFonts() {
  const cache = '/tmp/cinem-fonts-cache.css';
  try { const cached = readFileSync(cache, 'utf8'); if (cached.length > 10000) return cached; } catch {}
  const css = await (await fetch(FONTS_URL, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) })).text();
  const urls = [...new Set([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.woff2)\)/g)].map(m => m[1]))];
  let out = css;
  for (const u of urls) {
    const buf = Buffer.from(await (await fetch(u)).arrayBuffer());
    out = out.split(u).join(`data:font/woff2;base64,${buf.toString('base64')}`);
  }
  try { (await import('node:fs')).writeFileSync(cache, out); } catch {}
  return out;
}

function card(a, src) {
  const roles = (a.r || []).map(x => K[x]).filter(Boolean).join(' · ');
  const years = a.y && a.y !== 'غير محددة' ? a.y : '';
  const meta = [roles, years].filter(Boolean).join(' · ');
  const name = a.ar || a.id;
  const n = name.length;
  const nameSize = n > 26 ? 46 : n > 18 ? 54 : n > 12 ? 62 : n > 8 ? 70 : 78;
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<style>${FONT_CSS}</style>
<style>
  :root{--paper:#ece3d0;--ink:#14110f;--ink-2:#4a423a;--oxblood:#8f2418;--brass:#b08a3e;
        --disp:'Aref Ruqaa',serif;--body:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif}
  *{box-sizing:border-box;margin:0}
  html,body{width:1200px;height:630px}
  body{background:var(--paper);color:var(--ink);font-family:var(--body);font-weight:300;overflow:hidden;position:relative;
       background-image:radial-gradient(rgba(20,17,15,.07) 1px,transparent 1px);background-size:5px 5px}
  .hero{position:absolute;left:0;top:0;width:680px;height:630px;overflow:hidden}
  .hero img{display:block}
  .hero img.back{display:none}
  .hero.small img.back{display:block;width:100%;height:100%;object-fit:cover;object-position:center 22%;
    filter:blur(72px) saturate(.8) brightness(1.14);transform:scale(1.2);opacity:.5;
    -webkit-mask-image:linear-gradient(to right,#000 0%,#000 40%,rgba(0,0,0,.55) 66%,transparent 92%);
            mask-image:linear-gradient(to right,#000 0%,#000 40%,rgba(0,0,0,.55) 66%,transparent 92%)}
  .hero img.fill{width:100%;height:100%;object-fit:cover;object-position:center 22%;
    -webkit-mask-image:linear-gradient(to right,#000 0%,#000 46%,rgba(0,0,0,.72) 68%,rgba(0,0,0,.28) 86%,transparent 100%);
            mask-image:linear-gradient(to right,#000 0%,#000 46%,rgba(0,0,0,.72) 68%,rgba(0,0,0,.28) 86%,transparent 100%)}
  /* a source too small to fill the half without enlarging it: placed at its true size and
     dissolved into the page, so it reads as a print emerging from the paper */
  .hero img.placed{position:absolute;left:0;top:50%;transform:translateY(-50%);width:auto;height:auto;max-width:680px;max-height:630px;
    -webkit-mask-image:linear-gradient(to right,#000 0%,#000 58%,rgba(0,0,0,.55) 82%,transparent 100%),
                       linear-gradient(to bottom,transparent 0%,#000 7%,#000 93%,transparent 100%);
            mask-image:linear-gradient(to right,#000 0%,#000 58%,rgba(0,0,0,.55) 82%,transparent 100%),
                       linear-gradient(to bottom,transparent 0%,#000 7%,#000 93%,transparent 100%);
    -webkit-mask-composite:source-in;mask-composite:intersect}
  .hero::after{content:'';position:absolute;inset:0;
    background:linear-gradient(to right,rgba(236,227,208,0) 38%,rgba(236,227,208,.35) 68%,rgba(236,227,208,.82) 88%,var(--paper) 99%)}
  .mark{position:absolute;top:40px;right:60px;text-align:right;line-height:1.05;z-index:2}
  .mark b{display:block;font:700 38px var(--disp)}
  .mark i{display:block;margin-top:6px;font:400 12.5px var(--body);letter-spacing:.16em;color:var(--brass);direction:ltr}
  .text{position:absolute;right:60px;top:150px;width:520px;text-align:right;z-index:2;display:flex;flex-direction:column;gap:14px}
  .meta{font:600 18px var(--body);letter-spacing:.04em;color:var(--brass)}
  .name{font:700 ${nameSize}px/1.5 var(--disp);color:var(--ink)}
  .rule{width:66px;height:3px;background:var(--oxblood);margin:2px 0}
  .tag{font:300 23px/1.65 var(--body);color:var(--ink-2);display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
  .foot{position:absolute;right:60px;bottom:26px;z-index:2;font:400 13px var(--body);letter-spacing:.08em;direction:ltr;color:rgba(20,17,15,.38)}
</style></head><body>
  <div class="hero"><img class="back" src="${esc(src)}" alt=""><img class="front" src="${esc(src)}" alt=""></div>
  <div class="mark"><b>سينماتيك</b><i>EGYPTIAN GOLDEN AGE</i></div>
  <div class="text">
    <p class="meta">${esc(meta)}</p>
    <h1 class="name">${esc(name)}</h1>
    <div class="rule"></div>
    <p class="tag">${esc(a.t)}</p>
  </div>
  <div class="foot">egyptiangoldenage.vercel.app</div>
</body></html>`;
}

const dataUri = url => {
  try { return `data:image/jpeg;base64,${readFileSync(join(PUBLIC, url)).toString('base64')}`; }
  catch { return null; }
};

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const onlyArg = args.find(x => x.startsWith('--only'));
  const only = onlyArg ? (onlyArg.split('=')[1] || args[args.indexOf(onlyArg) + 1] || '').split(',').filter(Boolean) : null;

  const targets = A.filter(a => IMG[a.id] && (!only || only.includes(a.id)));
  await mkdir(OUT, { recursive: true });
  FONT_CSS = await loadFonts();

  let browser = await puppeteer.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
  let done = 0, skipped = 0;
  const failed = [];

  const fresh = async () => {
    const p = await browser.newPage();
    await p.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await p.setContent(card({ id: 'x', ar: '', r: [], y: '', t: '' }, ''), { waitUntil: 'domcontentloaded' });
    await p.evaluate(async () => { if (document.fonts && document.fonts.ready) await document.fonts.ready; });
    return p;
  };

  async function shoot(page, a, slot) {
    const file = join(OUT, `artist-${a.id}.jpg`);
    if (!force) { try { await stat(file); skipped++; return; } catch {} }
    const src = dataUri(IMG[a.id]);
    if (!src) { failed.push(`${a.id}: portrait file missing (${IMG[a.id]})`); return; }
    const roles = (a.r || []).map(x => K[x]).filter(Boolean).join(' · ');
    const years = a.y && a.y !== 'غير محددة' ? a.y : '';
    const name = a.ar || a.id;
    const n = name.length;
    const size = n > 26 ? 46 : n > 18 ? 54 : n > 12 ? 62 : n > 8 ? 70 : 78;
    const data = { src, name, meta: [roles, years].filter(Boolean).join(' · '), tag: a.t || '', size };
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        if (!browser.connected) { browser = await puppeteer.launch({ executablePath: CHROME, args: ['--no-sandbox'] }); pages[slot] = await fresh(); page = pages[slot]; }
        const withTimeout = (pr, ms) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error('card timeout')), ms))]);
        await withTimeout(page.evaluate(async d => {
          const hero = document.querySelector('.hero');
          const front = hero.querySelector('.front');
          const back = hero.querySelector('.back');
          hero.classList.remove('small');
          front.className = 'front'; back.className = 'back';
          document.querySelector('.name').textContent = d.name;
          document.querySelector('.name').style.fontSize = d.size + 'px';
          document.querySelector('.meta').textContent = d.meta;
          document.querySelector('.tag').textContent = d.tag;
          front.src = d.src; back.src = d.src;
          await Promise.all([front.decode().catch(() => {}), back.decode().catch(() => {})]);
          if (front.naturalWidth >= 300) front.classList.add('fill');
          else { front.classList.add('placed'); hero.classList.add('small'); }
        }, data), 8000);
        await page.screenshot({ path: file, type: 'jpeg', quality: 86, captureBeyondViewport: false });
        done++;
        return;
      } catch (e) {
        try { await pages[slot].close(); } catch {}
        try { pages[slot] = await fresh(); page = pages[slot]; } catch {}
        if (attempt === 1) failed.push(`${a.id}: ${e.message}`);
      }
    }
  }

  const WORKERS = 3;
  const pages = [];
  for (let i = 0; i < WORKERS; i++) pages.push(await fresh());
  let cursor = 0;
  await Promise.all(pages.map(async (pg, slot) => {
    while (cursor < targets.length) await shoot(pages[slot], targets[cursor++], slot);
  }));

  await browser.close();
  console.log(`share cards: ${done} written, ${skipped} already there, ${targets.length} artists with a portrait`);
  if (failed.length) { console.log(`failed (${failed.length}):`); for (const f of failed.slice(0, 10)) console.log('  ' + f); process.exitCode = 1; }
}

export { card, IMG };

if (process.argv[1] && process.argv[1].endsWith('share-cards.mjs')) await main();
