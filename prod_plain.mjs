import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('https://egyptiangoldenage.vercel.app/hakawati', { waitUntil: 'networkidle2' });
const ask = async (q, ms = 14000) => { const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter'); await new Promise(r => setTimeout(r, ms));
  return p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1]; return { t: (last?.innerText || '').replace(/\s+/g, ' ').trim(), links: [...last.querySelectorAll('.hk-links a')].map(a => a.textContent), card: last.querySelectorAll('.hk-fig').length }; }); };
for (const q of ['مين لحّن الأطلال', 'إيه أشهر أفلام أحمد زكي؟']) { const r = await ask(q); console.log('Q:', q, '\nA:', r.t.slice(0, 220), '\nlinks:', JSON.stringify(r.links), 'card:', r.card, '\n'); }
await b.close();
