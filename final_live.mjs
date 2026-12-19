import puppeteer from 'puppeteer-core';
const BASE = 'https://egyptiangoldenage.vercel.app';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const ask = async (p, q, ms = 16000) => {
  const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, ms));
  return p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1]; return { t: (last?.innerText || '').replace(/\s+/g, ' ').trim(), cards: document.querySelectorAll('.hk-fig').length }; });
};
const p1 = await b.newPage(); await p1.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p1.goto(BASE + '/hakawati', { waitUntil: 'networkidle2' });
console.log('PLAIN', JSON.stringify(await ask(p1, 'مين لحّن الأطلال')));
console.log('LAYOUT-PHONE', JSON.stringify(await p1.evaluate(() => { const r = e => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; }; return { head: r(document.querySelector('.hk-head-compact')), thread: r(document.querySelector('.hk-thread')), composer: r(document.querySelector('.hk-composer')), vh: innerHeight, docH: document.documentElement.scrollHeight }; })));
await p1.screenshot({ path: '/tmp/prod-chat-phone-plain.png' });
console.log('ASKED', JSON.stringify(await ask(p1, 'هات صورتها', 12000)));
await p1.screenshot({ path: '/tmp/prod-chat-phone-card.png' });
await p1.close();
const p2 = await b.newPage(); await p2.setViewport({ width: 1280, height: 800, deviceScaleFactor: 2 });
await p2.goto(BASE + '/hakawati', { waitUntil: 'networkidle2' });
await ask(p2, 'مين لحّن الأطلال');
console.log('LAYOUT-DESKTOP', JSON.stringify(await p2.evaluate(() => { const r = e => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.right), Math.round(b.top), Math.round(b.bottom)]; }; return { head: r(document.querySelector('.hk-head-compact')), thread: r(document.querySelector('.hk-thread')), composer: r(document.querySelector('.hk-composer')), bubble: r(document.querySelector('.hk-row.bot .hk-bubble')), vh: innerHeight, docH: document.documentElement.scrollHeight }; })));
await p2.screenshot({ path: '/tmp/prod-chat-desktop.png' });
await p2.close();
for (const [url, tag] of [['/artist/umm', 'artist'], ['/song/atlal', 'song']]) {
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await p.goto(BASE + url, { waitUntil: 'networkidle2' });
  console.log(tag.toUpperCase(), JSON.stringify(await p.evaluate(() => { const ph = document.querySelector('.ph.portrait'); const r = ph && ph.getBoundingClientRect();
    const n = document.querySelector('.profile h1, .song h1, .latin'); const nr = n && n.getBoundingClientRect();
    const l = document.querySelector('.hk-launch').getBoundingClientRect();
    const ov = nr ? !(l.right < nr.left || l.left > nr.right || l.bottom < nr.top || l.top > nr.bottom) : null;
    return { frame: r ? [Math.round(r.left - 6), Math.round(r.right + 6)] : null, overlap: ov, scrollW: document.documentElement.scrollWidth, innerW: innerWidth }; })));
  await p.screenshot({ path: `/tmp/prod-${tag}.png` });
  await p.close();
}
await b.close();
