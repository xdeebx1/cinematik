import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844 });
await p.goto('http://localhost:4191/hakawati', { waitUntil: 'networkidle2' });
for (const q of ['مين لحّن الأطلال', 'هات صورتها']) { const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter'); await new Promise(r => setTimeout(r, 2500)); }
console.log(await p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1]; return JSON.stringify({ t: (last.innerText || '').replace(/\s+/g, ' ').trim(), cards: document.querySelectorAll('.hk-fig').length }); }));
await b.close();
