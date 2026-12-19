import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
for (const [url, tag] of [['/artist/umm', 'artist-top'], ['/song/atlal', 'song-top']]) {
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await p.goto('http://localhost:4191' + url, { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 400));
  console.log(tag, await p.evaluate(() => { const l = document.querySelector('.hk-launch').getBoundingClientRect(); const n = document.querySelector('.profile h1, .song h1, .latin'); const nr = n && n.getBoundingClientRect();
    const ov = nr ? !(l.right < nr.left || l.left > nr.right || l.bottom < nr.top || l.top > nr.bottom) : null;
    return JSON.stringify({ launch: [Math.round(l.left), Math.round(l.top), Math.round(l.right), Math.round(l.bottom)], name: nr ? [Math.round(nr.left), Math.round(nr.top), Math.round(nr.right), Math.round(nr.bottom)] : null, overlap: ov, opacity: getComputedStyle(document.querySelector('.hk-launch')).opacity }); }));
  await p.screenshot({ path: `/tmp/${tag}.png` });
  await p.close();
}
await b.close();
