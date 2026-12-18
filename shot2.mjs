import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
for (const [w,h,tag] of [[390,844,'phone'],[1280,800,'desktop']]) {
  const p=await b.newPage(); await p.setViewport({width:w,height:h,deviceScaleFactor:2});
  await p.goto('http://localhost:4190/hakawati',{waitUntil:'networkidle2'});
  const input=await p.$('input,textarea'); if(input){await input.type('مين لحّن الأطلال؟'); await p.keyboard.press('Enter');}
  await new Promise(r=>setTimeout(r,6000));
  await p.screenshot({path:`/tmp/hk-fixed-${tag}.png`});
  await p.close();
}
await b.close();
