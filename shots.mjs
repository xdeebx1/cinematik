import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
async function run(w,h,tag){
  const p=await b.newPage(); await p.setViewport({width:w,height:h,deviceScaleFactor:2});
  await p.goto('http://localhost:4190/hakawati',{waitUntil:'networkidle2',timeout:45000});
  await new Promise(r=>setTimeout(r,600));
  const info=await p.evaluate(()=>{
    const de=document.documentElement;
    return {footer:!!document.querySelector('footer'), navHas:!!document.querySelector('a[href="#/hakawati"],a[href="/hakawati"]'),
      scrollH:de.scrollHeight, innerH:window.innerHeight, bodyOverflow:getComputedStyle(document.body).overflow};
  });
  console.log(tag,'empty:',JSON.stringify(info));
  await p.screenshot({path:`/tmp/hk-${tag}-empty.png`});
  const input=await p.$('input,textarea');
  if(input){ await input.type('مين لحّن الأطلال؟'); await p.keyboard.press('Enter'); }
  await new Promise(r=>setTimeout(r,700));
  await p.screenshot({path:`/tmp/hk-${tag}-stream.png`});
  const mid=await p.evaluate(()=>({stop:!!document.querySelector('[data-stop],button[aria-label*="وقف"],button[aria-label*="إيقاف"]'), txt:document.body.innerText.slice(0,200)}));
  console.log(tag,'stream:',JSON.stringify(mid).slice(0,240));
  await new Promise(r=>setTimeout(r,4000));
  await p.screenshot({path:`/tmp/hk-${tag}-done.png`});
  const done=await p.evaluate(()=>({img:!!document.querySelector('img'), text:document.body.innerText.slice(-300)}));
  console.log(tag,'done:',JSON.stringify(done).slice(0,300));
  await p.close();
}
await run(390,844,'phone'); await run(1280,800,'desktop');
await b.close();
