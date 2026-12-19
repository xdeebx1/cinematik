import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://localhost:4191/hakawati', { waitUntil: 'networkidle2' });
const ask = async (q, ms = 2200) => { const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter'); await new Promise(r => setTimeout(r, ms));
  return p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1]; return { t: (last.innerText || '').replace(/\s+/g, ' ').trim().slice(-90), links: [...last.querySelectorAll('.hk-links a')].map(a => a.textContent) }; }); };
for (const q of ['مين عبد الحليم حافظ', 'وإيه أشهر أغانيه؟', 'ايوه']) console.log(q, '→', JSON.stringify(await ask(q)));
await b.close();
