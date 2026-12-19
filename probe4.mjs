import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
const p=await b.newPage(); await p.setViewport({width:390,height:844,deviceScaleFactor:2});
await p.goto('http://localhost:4190/hakawati',{waitUntil:'networkidle2'});
const i=await p.$('input,textarea'); await i.type('مين لحّن الأطلال؟'); await p.keyboard.press('Enter');
await new Promise(r=>setTimeout(r,6000));
console.log(await p.evaluate(()=>{const e=document.elementFromPoint(350,235);const c=e&&e.closest('*');return e? e.outerHTML.slice(0,220):'none';}));
await b.close();
