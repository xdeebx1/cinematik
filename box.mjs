import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://localhost:4191/artist/umm', { waitUntil: 'networkidle2' });
console.log(await p.evaluate(() => {
  const r = e => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
  const fig = document.querySelector('.ph.portrait'); const img = fig.querySelector('img');
  const h1 = document.querySelector('.profile h1');
  return JSON.stringify({ fig: r(fig), img: r(img), h1: r(h1), figCS: getComputedStyle(fig).height + '/' + getComputedStyle(fig).padding + '/' + getComputedStyle(fig).borderTopWidth, imgCS: getComputedStyle(img).height + '/' + getComputedStyle(img).objectFit });
}));
await b.close();
