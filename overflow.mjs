import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://localhost:4191/artist/umm', { waitUntil: 'networkidle2' });
console.log(await p.evaluate(() => {
  const W = innerWidth;
  const rows = [...document.querySelectorAll('body *')].map(e => { const r = e.getBoundingClientRect(); return { c: e.tagName + '.' + (e.className || '').toString().split(' ')[0], l: Math.round(r.left), r: Math.round(r.right) }; })
    .filter(x => x.r > W + 0.5 || x.l < -0.5);
  const ph = document.querySelector('.ph.portrait'); const r = ph.getBoundingClientRect();
  return JSON.stringify({ scrollW: document.documentElement.scrollWidth, bodyScrollW: document.body.scrollWidth, fig: [Math.round(r.left), Math.round(r.right)], rows: rows.slice(0, 10) });
}));
await b.close();
