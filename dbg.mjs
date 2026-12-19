import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844 });
p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 200)); });
p.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0, 300)));
await p.goto('http://localhost:4191/artist/halim', { waitUntil: 'networkidle2' });
console.log('title', await p.title());
console.log('body head', (await p.evaluate(() => document.body.innerText)).replace(/\s+/g,' ').slice(0, 160));
await b.close();
