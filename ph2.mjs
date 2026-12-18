import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
const p=await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.goto('http://localhost:4180/artist/abbasbalidi',{waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.hk-launch').click());
await new Promise(r=>setTimeout(r,500));
await p.evaluate(()=>document.querySelector('.hk-sug').click());
await new Promise(r=>setTimeout(r,3200));
const m=await p.evaluate(()=>{
  const el=s=>document.querySelector(s);
  const box=e=>{const b=e.getBoundingClientRect(); return {y:Math.round(b.y),h:Math.round(b.height)};};
  const body=el('.hk-body');
  return {body:box(body), foot:box(el('.hk-foot')), inputFont:getComputedStyle(el('.hk-input')).fontSize, scrollH:body.scrollHeight, clientH:body.clientHeight, pageScrollY:window.scrollY};
});
console.log('answered', JSON.stringify(m));
await p.screenshot({path:'/downloads/hk-phone-answer.png'});
await b.close();
