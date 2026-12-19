import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 3 });
await p.goto('http://localhost:4191/artist/umm', { waitUntil: 'networkidle2' });
const el = await p.$('.ph.portrait');
await el.screenshot({ path: '/tmp/zoom-portrait.png' });
console.log(await p.evaluate(() => { const ph = document.querySelector('.ph.portrait'); const cs = getComputedStyle(ph, '::after'); return JSON.stringify({ bs: cs.borderStyle, bw: cs.borderWidth, bi: cs.borderImageSource.slice(0, 60), inset: cs.inset, z: cs.zIndex, content: cs.content }); }));
await b.close();
