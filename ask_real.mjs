import puppeteer from 'puppeteer-core';
const qs = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://localhost:4192/hakawati', { waitUntil: 'networkidle2' });
for (const q of qs) {
  const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, 13000));
  const out = await p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1]; return { t: (last?.innerText || '').replace(/\s+/g, ' ').trim(), cards: document.querySelectorAll('.hk-fig').length }; });
  console.log('Q:', q, '\nA:', out.t, '\ncards:', out.cards, '\n');
}
await b.close();
