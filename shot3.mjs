import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
for (const [w,h,tag] of [[390,844,'phone'],[1280,800,'desktop']]) {
  const p=await b.newPage(); await p.setViewport({width:w,height:h,deviceScaleFactor:2});
  await p.goto('http://localhost:4190/hakawati',{waitUntil:'networkidle2'});
  const i=await p.$('input,textarea'); await i.type('مين لحّن الأطلال؟'); await p.keyboard.press('Enter');
  await new Promise(r=>setTimeout(r,7000));
  const m=await p.evaluate(()=>{const r=e=>{const b=e.getBoundingClientRect();return {y:Math.round(b.y),h:Math.round(b.height),bottom:Math.round(b.bottom)}};
    return {head:r(document.querySelector('.hk-page .head')), thread:r(document.querySelector('.hk-thread')), composer:r(document.querySelector('.hk-composer')), vh:innerHeight,
      fig:document.querySelector('.hk-fig')&&r(document.querySelector('.hk-fig')), footer:!!document.querySelector('footer')};});
  console.log(tag, JSON.stringify(m));
  await p.screenshot({path:`/tmp/new-${tag}.png`});
  await p.close();
}
await b.close();
