import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
// 1) artist page phone, scrolled into the name
for (const [url, tag, scroll] of [['/artist/umm', 'artist', 420], ['/song/atlal', 'song', 260]]) {
  for (const w of [390, 360]) {
    const p = await b.newPage(); await p.setViewport({ width: w, height: 844, deviceScaleFactor: 2 });
    await p.goto('http://localhost:4191' + url, { waitUntil: 'networkidle2' });
    await p.evaluate(s => window.scrollTo(0, s), scroll);
    await new Promise(r => setTimeout(r, 500));
    const o = await p.evaluate(() => {
      const ph = document.querySelector('.ph.portrait') || document.querySelector('.vinyl');
      const r = ph.getBoundingClientRect();
      const lch = document.querySelector('.hk-launch');
      const lr = lch.getBoundingClientRect();
      const cs = getComputedStyle(lch);
      const name = document.querySelector('.profile h1') || document.querySelector('.song h1') || document.querySelector('.latin');
      const nr = name ? name.getBoundingClientRect() : null;
      const overlap = nr && !(lr.right < nr.left || lr.left > nr.right || lr.bottom < nr.top || lr.top > nr.bottom);
      return { W: innerWidth, figL: Math.round(r.left - 6), figR: Math.round(r.right + 6), scrollW: document.documentElement.scrollWidth,
        launchOpacity: cs.opacity, launchBox: [Math.round(lr.left), Math.round(lr.right), Math.round(lr.top)], nameBox: nr ? [Math.round(nr.left), Math.round(nr.right), Math.round(nr.top), Math.round(nr.bottom)] : null, overlap: !!overlap };
    });
    console.log(tag, w, JSON.stringify(o));
    if (w === 390) await p.screenshot({ path: `/tmp/fix-${tag}-390.png` });
    await p.close();
  }
}
// 2) chat layout at both sizes with a real answer + card
for (const [w, h, tag] of [[390, 844, 'chat-phone'], [1280, 800, 'chat-desktop']]) {
  const p = await b.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  await p.goto('http://localhost:4191/hakawati', { waitUntil: 'networkidle2' });
  for (const q of ['مين لحّن الأطلال', 'هات صورتها']) {
    const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter');
    await new Promise(r => setTimeout(r, 2500));
  }
  const m = await p.evaluate(() => {
    const r = e => { const b = e.getBoundingClientRect(); return { y: Math.round(b.y), h: Math.round(b.height), bottom: Math.round(b.bottom), l: Math.round(b.left), right: Math.round(b.right) }; };
    return { head: r(document.querySelector('.hk-head-compact')), thread: r(document.querySelector('.hk-thread')), bubble: r(document.querySelector('.hk-row.bot .hk-bubble')), composer: r(document.querySelector('.hk-composer')), vh: innerHeight, scrollH: document.documentElement.scrollHeight };
  });
  console.log(tag, JSON.stringify(m));
  await p.screenshot({ path: `/tmp/fix-${tag}.png` });
  await p.close();
}
await b.close();
