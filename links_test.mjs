import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://localhost:4191/hakawati', { waitUntil: 'networkidle2' });
for (const q of ['مين لحّن الأطلال', 'هاتلي بروفايل عبد الحليم', 'هاتلي أغنية الأطلال']) {
  const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, 2500));
  const out = await p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1];
    return { t: (last.innerText || '').replace(/\s+/g, ' ').slice(0, 70), links: [...last.querySelectorAll('.hk-links a')].map(a => a.textContent + ' → ' + a.getAttribute('href')), cards: last.querySelectorAll('.hk-fig').length }; });
  console.log(q, '→', JSON.stringify(out));
}
await p.screenshot({ path: '/tmp/links-phone.png' });
await b.close();
