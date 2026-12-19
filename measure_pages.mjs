import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
for (const url of ['/artist/umm', '/song/atlal']) {
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await p.goto('http://localhost:4191' + url, { waitUntil: 'networkidle2' });
  const out = await p.evaluate(() => {
    const W = innerWidth;
    const bad = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.left < -0.5 || r.right > W + 0.5); })
      .slice(0, 8).map(e => ({ tag: e.tagName + '.' + (e.className || '').toString().split(' ').slice(0,2).join('.'), l: Math.round(e.getBoundingClientRect().left), r: Math.round(e.getBoundingClientRect().right) }));
    const ph = document.querySelector('.ph.portrait');
    const launcher = document.querySelector('.hk-launch');
    const h1 = document.querySelector('.profile h1');
    const lat = document.querySelector('.latin');
    const box = e => e ? { l: Math.round(e.getBoundingClientRect().left), r: Math.round(e.getBoundingClientRect().right), t: Math.round(e.getBoundingClientRect().top), b: Math.round(e.getBoundingClientRect().bottom) } : null;
    return { W, scrollW: document.documentElement.scrollWidth, overflow: bad, portrait: box(ph), launcher: box(launcher), h1: box(h1), latin: box(lat) };
  });
  console.log(url, JSON.stringify(out));
  await p.screenshot({ path: '/tmp/page' + url.replace(/\//g, '-') + '.png' });
  await p.close();
}
await b.close();
