import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await p.goto('http://localhost:4191/hakawati', { waitUntil: 'networkidle2' });
for (const q of ['مين لحّن الأطلال', 'هات صورتها']) { const i = await p.$('input,textarea'); await i.click({ clickCount: 3 }); await i.type(q); await p.keyboard.press('Enter'); await new Promise(r => setTimeout(r, 2500)); }
console.log(await p.evaluate(() => { const bb = document.querySelectorAll('.hk-row.bot .hk-bubble'); const bub = bb[bb.length-1].getBoundingClientRect(); const av = document.querySelectorAll('.hk-row.bot .hk-av'); const a = av[av.length-1].getBoundingClientRect(); return JSON.stringify({ bubble: [Math.round(bub.left), Math.round(bub.right)], avatar: [Math.round(a.left), Math.round(a.right)], gap: Math.round(a.left - bub.right) }); }));
await p.screenshot({ path: '/tmp/fix-chat-phone.png' });
await b.close();
