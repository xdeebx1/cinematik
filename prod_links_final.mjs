import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('https://egyptiangoldenage.vercel.app/hakawati', { waitUntil: 'networkidle2' });
const ask = async (q, ms = 14000) => { const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter'); await new Promise(r => setTimeout(r, ms));
  return p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1];
    return { t: (last.innerText || '').replace(/\s+/g, ' ').trim().slice(-120), links: [...last.querySelectorAll('.hk-links a')].map(a => a.textContent + ' ' + a.getAttribute('href')), figs: [...last.querySelectorAll('.hk-fig img')].map(i => i.getAttribute('src')), caps: [...last.querySelectorAll('.hk-fig figcaption')].map(c => c.textContent) }; }); };
for (const q of ['مين عادل إمام', 'اه', 'هاتلي لينك أغنية الأطلال']) { const r = await ask(q); console.log('Q:', q, '\nA:', r.t, '\nlinks:', JSON.stringify(r.links), 'imgs:', JSON.stringify(r.figs), 'caps:', JSON.stringify(r.caps), '\n'); }
await p.screenshot({ path: '/tmp/prod-links-final.png' });
await b.close();
