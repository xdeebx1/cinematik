import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
for (const [w,h,tag] of [[390,844,'phone'],[1280,800,'desktop']]) {
  const p=await b.newPage(); await p.setViewport({width:w,height:h,deviceScaleFactor:2});
  await p.goto('http://localhost:4190/hakawati',{waitUntil:'networkidle2'});
  const input=await p.$('input,textarea'); if(input){await input.type('مين لحّن الأطلال؟'); await p.keyboard.press('Enter');}
  await new Promise(r=>setTimeout(r,6500));
  const m=await p.evaluate(()=>{const r=e=>{const b=e.getBoundingClientRect();return {x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height),bottom:Math.round(b.bottom)}};
    const fig=document.querySelector('.hk-fig'), img=document.querySelector('.hk-fig img'), cap=document.querySelector('.hk-fig figcaption'), comp=document.querySelector('.hk-composer'), th=document.querySelector('.hk-thread');
    return {fig:fig&&r(fig), img:img&&r(img), cap:cap&&r(cap), composer:comp&&r(comp), thread:th&&r(th), vh:innerHeight};});
  console.log(tag, JSON.stringify(m));
  await p.screenshot({path:`/tmp/hk2-${tag}.png`});
  await p.close();
}
await b.close();
