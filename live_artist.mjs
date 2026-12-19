import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
for (const [base, tag] of [['https://egyptiangoldenage.vercel.app', 'live'], ['http://localhost:4191', 'local']]) {
  for (const w of [390, 360]) {
    const p = await b.newPage(); await p.setViewport({ width: w, height: 844, deviceScaleFactor: 2 });
    await p.goto(base + '/artist/umm', { waitUntil: 'networkidle2' });
    const o = await p.evaluate(() => {
      const ph = document.querySelector('.ph.portrait');
      const r = ph.getBoundingClientRect();
      const cs = getComputedStyle(ph);
      return { cls: ph.className, l: Math.round(r.left), rr: Math.round(r.right), w: Math.round(r.width), maxW: cs.maxWidth, pos: cs.position,
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        afterInset: getComputedStyle(ph, '::after').inset };
    });
    console.log(tag, w, JSON.stringify(o));
    if (tag === 'live' && w === 390) await p.screenshot({ path: '/tmp/live-artist-390.png' });
    await p.close();
  }
}
await b.close();
