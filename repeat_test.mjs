import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://localhost:4191/hakawati', { waitUntil: 'networkidle2' });
for (const q of ['هاتلي بروفايل عبد الحليم', 'هاتلي بروفايل عبد الحليم', 'هاتلي لينك الأعمال', 'مين لحّن الأطلال', 'هاتلي أغنية الأطلال']) {
  const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, 2200));
  const out = await p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1];
    return { t: (last.innerText || '').replace(/\s+/g, ' ').slice(0, 90), links: [...last.querySelectorAll('.hk-links a')].map(a => a.textContent) }; });
  console.log(q, '→', JSON.stringify(out));
}
await p.screenshot({ path: '/tmp/repeat-phone.png' });
await b.close();
