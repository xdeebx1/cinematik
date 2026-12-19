import puppeteer from 'puppeteer-core';
const BASE = 'https://egyptiangoldenage.vercel.app';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto(BASE + '/hakawati', { waitUntil: 'networkidle2' });
const ask = async (q, ms = 16000) => {
  const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, ms));
  return p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1];
    return { t: (last?.innerText || '').replace(/\s+/g, ' ').trim(), cards: document.querySelectorAll('.hk-fig').length }; });
};
console.log('A1', JSON.stringify(await ask('أنا بتكلم عن سعاد حسني ليه جياب كرت ام كلثوم')));
await p.screenshot({ path: '/tmp/live-complaint2.png' });
console.log('A2', JSON.stringify(await ask('هل سعاد حسني اتجوزت عبد الحليم', 16000)));
await p.close();
await b.close();
