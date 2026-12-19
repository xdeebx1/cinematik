import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
for (const w of [390, 1280]) {
  for (const url of ['/artist/halim', '/artist/umm', '/artist/sunbati', '/song/atlal', '/film/wardaabyad']) {
    const p = await b.newPage(); await p.setViewport({ width: w, height: w === 390 ? 844 : 800, deviceScaleFactor: 2 });
    await p.goto('https://egyptiangoldenage.vercel.app' + url, { waitUntil: 'networkidle2' });
    const o = await p.evaluate(() => { const btns = [...document.querySelectorAll('.shbtn')]; const b0 = btns[0]?.getBoundingClientRect();
      const cr = document.querySelector('.crumb')?.getBoundingClientRect(); const pr = document.querySelector('.ph.portrait')?.getBoundingClientRect();
      return { n: btns.length, top: b0 ? Math.round(b0.top) : null, overlapCrumb: b0 && cr ? !(b0.right < cr.left || b0.left > cr.right || b0.bottom < cr.top || b0.top > cr.bottom) : null, portraitTop: pr ? Math.round(pr.top) : null, prevNext: !!document.querySelector('.pn') }; });
    console.log(w, url, JSON.stringify(o));
    if (w === 390 && url === '/artist/halim') await p.screenshot({ path: '/tmp/prod-share-390-halim.png' });
    if (w === 390 && url === '/artist/sunbati') await p.screenshot({ path: '/tmp/prod-share-390-sunbati.png' });
    if (w === 1280 && url === '/artist/umm') await p.screenshot({ path: '/tmp/prod-share-1280.png' });
    await p.close();
  }
}
await b.close();
