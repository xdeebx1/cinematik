import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://localhost:4191/artist/umm', { waitUntil: 'networkidle2' });
console.log(await p.evaluate(() => {
  const ph = document.querySelector('.ph.portrait');
  const cs = getComputedStyle(ph, '::after');
  const r = ph.getBoundingClientRect();
  const parent = ph.parentElement.getBoundingClientRect();
  const wrap = ph.closest('.wrap, main, section');
  return JSON.stringify({ cls: ph.className, rect: [r.left, r.right, r.width].map(Math.round), parentCls: ph.parentElement.className, parent: [parent.left, parent.right].map(Math.round),
    afterInset: cs.inset, afterBorder: cs.borderTopWidth, afterImg: (cs.borderImageSource || '').slice(0, 40), display: cs.display,
    wrapCls: wrap && wrap.className, wrapRect: wrap ? [Math.round(wrap.getBoundingClientRect().left), Math.round(wrap.getBoundingClientRect().right)] : null });
}));
await b.close();
