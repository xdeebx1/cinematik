import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const pages = ['/artist/halim', '/artist/umm', '/artist/adlelemam', '/song/atlal', '/film/wardaabyad'];
for (const w of [390, 1280]) {
  for (const url of pages) {
    const p = await b.newPage(); await p.setViewport({ width: w, height: w === 390 ? 844 : 800, deviceScaleFactor: 2 });
    await p.goto('http://localhost:4191' + url, { waitUntil: 'networkidle2' });
    const o = await p.evaluate(() => {
      const btns = [...document.querySelectorAll('.shbtn')];
      const b0 = btns[0] && btns[0].getBoundingClientRect();
      const cr = document.querySelector('.crumb')?.getBoundingClientRect();
      const pr = document.querySelector('.ph.portrait')?.getBoundingClientRect();
      const prev = document.querySelector('.pn');
      return { n: btns.length, btn: b0 ? [Math.round(b0.left), Math.round(b0.top), Math.round(b0.right), Math.round(b0.bottom)] : null,
        crumb: cr ? [Math.round(cr.left), Math.round(cr.top), Math.round(cr.right)] : null,
        portraitTop: pr ? Math.round(pr.top) : null,
        overlapCrumb: b0 && cr ? !(b0.right < cr.left || b0.left > cr.right || b0.bottom < cr.top || b0.top > cr.bottom) : null,
        prevNext: !!prev, docH: document.documentElement.scrollHeight };
    });
    console.log(w, url, JSON.stringify(o));
    if (w === 390 && ['/artist/halim', '/artist/adlelemam', '/song/atlal'].includes(url)) await p.screenshot({ path: `/tmp/sh390-${url.replace(/\//g, '-')}.png` });
    if (w === 1280 && url === '/artist/umm') await p.screenshot({ path: '/tmp/sh1280-artist.png' });
    await p.close();
  }
}
await b.close();
