import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
for (const [base, tag] of [['http://localhost:4191', 'local'], ['https://egyptiangoldenage.vercel.app', 'live']]) {
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 3 });
  await p.goto(base + '/artist/umm', { waitUntil: 'networkidle2' });
  const box = await p.evaluate(() => { const r = document.querySelector('.ph.portrait').getBoundingClientRect(); return { x: 0, y: Math.max(0, r.top + window.scrollY - 20), w: innerWidth, h: 140 }; });
  await p.screenshot({ path: `/tmp/clip-${tag}.png`, clip: { x: box.x, y: box.y, width: box.w, height: box.h }, captureBeyondViewport: true });
  await p.close();
}
await b.close();
