import puppeteer from 'puppeteer-core';
const runs = [
  { name: 'الأطلال (نص فقط)', qs: ['مين لحّن الأطلال'] },
  { name: 'الأطلال ثم هات صورتها', qs: ['مين لحّن الأطلال', 'هات صورتها'] },
  { name: 'سعاد حسني', qs: ['هل سعاد حسني اتجوزت عبد الحليم'] },
  { name: 'شكوى الكرت', qs: ['أنا بتكلم عن سعاد حسني ليه جياب كرت ام كلثوم'] },
  { name: 'عادل إمام صورة', qs: ['هات لي صورة عادل إمام'] },
];
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
for (const r of runs) {
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await p.goto('http://localhost:4191/hakawati', { waitUntil: 'networkidle2' });
  for (const q of r.qs) {
    const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter');
    await new Promise(x => setTimeout(x, 2500));
  }
  const out = await p.evaluate(() => {
    const rows = [...document.querySelectorAll('.hk-row.bot')];
    const last = rows[rows.length - 1];
    return {
      text: (last?.innerText || '').replace(/\s+/g, ' ').slice(0, 70),
      card: last?.querySelector('.hk-fig figcaption')?.innerText || '(لا بطاقة)',
      chip: last?.querySelector('.hk-chip')?.innerText.replace(/\s+/g, ' ') || '(لا شيب)',
      cards: document.querySelectorAll('.hk-fig').length,
    };
  });
  console.log(r.name, '→', JSON.stringify(out));
  await p.close();
}
await b.close();
