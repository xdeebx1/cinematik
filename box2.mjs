import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://localhost:4191/artist/umm', { waitUntil: 'networkidle2' });
console.log(await p.evaluate(() => {
  const r = e => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
  const art = document.querySelector('article.profile'); const fig = document.querySelector('.ph.portrait'); const txt = document.querySelector('.profile-text'); const h1 = txt.querySelector('h1');
  const cs = getComputedStyle(art);
  return JSON.stringify({ art: r(art), cols: cs.gridTemplateColumns, rows: cs.gridTemplateRows, gap: cs.gap, fig: r(fig), txt: r(txt), h1: r(h1), h1margin: getComputedStyle(h1).margin });
}));
await b.close();
