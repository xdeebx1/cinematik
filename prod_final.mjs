import puppeteer from 'puppeteer-core';
const BASE = 'https://egyptiangoldenage.vercel.app';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto(BASE + '/hakawati', { waitUntil: 'networkidle2' });
const ask = async (q, ms = 14000) => {
  const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, ms));
  return p.evaluate(() => { const rows = [...document.querySelectorAll('.hk-row.bot')]; const last = rows[rows.length - 1];
    return { t: (last?.innerText || '').replace(/\s+/g, ' ').trim(), links: [...last.querySelectorAll('.hk-links a')].map(a => a.textContent), card: last.querySelectorAll('.hk-fig').length }; });
};
for (const q of ['مين لحّن الأطلال', 'هاتلي أغنية الأطلال', 'هاتلي بروفايل عبد الحليم', 'هاتلي بروفايل عبد الحليم', 'هات صورتها', 'أنا بتكلم عن سعاد حسني ليه جياب كرت ام كلثوم']) {
  const r = await ask(q);
  console.log('Q:', q, '\nA:', r.t.slice(0, 230), '\nlinks:', JSON.stringify(r.links), 'cards:', r.card, '\n');
}
await p.screenshot({ path: '/tmp/prod-final-phone.png' });
await b.close();
