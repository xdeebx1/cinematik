import puppeteer from 'puppeteer-core';
const BASE = 'https://egyptiangoldenage.vercel.app';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });

// 1) his exact complaint wording, real model
const p1 = await b.newPage(); await p1.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p1.goto(BASE + '/hakwati'.replace('hakwati', 'hakawati'), { waitUntil: 'networkidle2' });
const ask = async (page, q, ms = 14000) => {
  const i = await page.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await page.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, ms));
  return page.evaluate(() => {
    const rows = [...document.querySelectorAll('.hk-row.bot')];
    const last = rows[rows.length - 1];
    return { text: (last?.innerText || '').replace(/\s+/g, ' ').trim(), cards: document.querySelectorAll('.hk-fig').length, chip: !!document.querySelector('.hk-chip') };
  });
};
const r1 = await ask(p1, 'أنا بتكلم عن سعاد حسني ليه جياب كرت ام كلثوم');
console.log('COMPLAINT', JSON.stringify(r1));
await p1.screenshot({ path: '/tmp/live-complaint.png' });
await p1.close();

// 2) plain question then explicit ask
const p2 = await b.newPage(); await p2.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p2.goto(BASE + '/hakawati', { waitUntil: 'networkidle2' });
const a1 = await ask(p2, 'مين لحّن الأطلال');
console.log('PLAIN', JSON.stringify({ text: a1.text.slice(0, 120), cards: a1.cards }));
const a2 = await ask(p2, 'هات صورتها', 12000);
console.log('ASKED', JSON.stringify({ text: a2.text.slice(0, 80), cards: a2.cards, chip: a2.chip }));
const layoutPhone = await p2.evaluate(() => { const r = e => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; };
  return { head: r(document.querySelector('.hk-head-compact')), thread: r(document.querySelector('.hk-thread')), composer: r(document.querySelector('.hk-composer')), vh: innerHeight, docH: document.documentElement.scrollHeight }; });
console.log('LAYOUT-PHONE', JSON.stringify(layoutPhone));
await p2.screenshot({ path: '/tmp/live-chat-phone.png' });
await p2.close();

// 3) desktop layout
const p3 = await b.newPage(); await p3.setViewport({ width: 1280, height: 800, deviceScaleFactor: 2 });
await p3.goto(BASE + '/hakawati', { waitUntil: 'networkidle2' });
const d1 = await ask(p3, 'مين لحّن الأطلال');
console.log('DESKTOP-TEXT', JSON.stringify({ text: d1.text.slice(0, 80), cards: d1.cards }));
console.log('LAYOUT-DESKTOP', JSON.stringify(await p3.evaluate(() => { const r = e => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.right), Math.round(b.top), Math.round(b.bottom)]; };
  return { head: r(document.querySelector('.hk-head-compact')), thread: r(document.querySelector('.hk-thread')), composer: r(document.querySelector('.hk-composer')), bubble: r(document.querySelector('.hk-row.bot .hk-bubble')), vh: innerHeight, docH: document.documentElement.scrollHeight }; })));
await p3.screenshot({ path: '/tmp/live-chat-desktop.png' });
await p3.close();

// 4) artist + song phone
for (const [url, tag] of [['/artist/umm', 'artist'], ['/song/atlal', 'song']]) {
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await p.goto(BASE + url, { waitUntil: 'networkidle2' });
  console.log(tag.toUpperCase(), JSON.stringify(await p.evaluate(() => {
    const ph = document.querySelector('.ph.portrait'); const r = ph && ph.getBoundingClientRect();
    const n = document.querySelector('.profile h1, .song h1, .latin'); const nr = n && n.getBoundingClientRect();
    const l = document.querySelector('.hk-launch').getBoundingClientRect();
    const ov = nr ? !(l.right < nr.left || l.left > nr.right || l.bottom < nr.top || l.top > nr.bottom) : null;
    return { frame: r ? [Math.round(r.left - 6), Math.round(r.right + 6)] : null, name: nr ? [Math.round(nr.left), Math.round(nr.top), Math.round(nr.right), Math.round(nr.bottom)] : null, launcher: [Math.round(l.left), Math.round(l.top)], overlap: ov, scrollW: document.documentElement.scrollWidth, innerW: innerWidth };
  })));
  await p.screenshot({ path: `/tmp/live-${tag}.png` });
  await p.close();
}
await b.close();
