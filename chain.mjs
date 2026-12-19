import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
for (const url of ['/artist/umm', '/song/atlal']) {
  const p = await b.newPage(); await p.setViewport({ width: 360, height: 844, deviceScaleFactor: 2 });
  await p.goto('http://localhost:4191' + url, { waitUntil: 'networkidle2' });
  console.log(url, await p.evaluate(() => {
    const out = [];
    let el = document.querySelector('.ph.portrait') || document.querySelector('.vinyl');
    while (el && el !== document.body) {
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      out.push({ tag: el.tagName + '.' + (el.className || '').toString().split(' ').slice(0, 2).join('.'), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width), pad: cs.paddingLeft + '/' + cs.paddingRight, mw: cs.maxWidth, cols: cs.gridTemplateColumns.slice(0, 40) });
      el = el.parentElement;
    }
    return JSON.stringify(out);
  }));
  await p.close();
}
await b.close();
