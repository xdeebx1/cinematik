import puppeteer from 'puppeteer-core';
const tag=process.argv[2]||'before';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
const p=await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.goto('http://localhost:4180/artist/abbasbalidi',{waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,700));
await p.evaluate(()=>{document.querySelector('.hk-launch').click();});
await new Promise(r=>setTimeout(r,600));
const m=await p.evaluate(()=>{
  const el=s=>document.querySelector(s);
  const box=e=>{if(!e) return null; const b=e.getBoundingClientRect(); return {x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height)};};
  return {panel:box(el('.hk')), head:box(el('.hk-head')), body:box(el('.hk-body')), foot:box(el('.hk-foot')), inputFont:getComputedStyle(el('.hk-input')).fontSize, sugFont:getComputedStyle(el('.hk-sug')).fontSize, vh:window.innerHeight, docScrollLocked:getComputedStyle(document.body).overflow};
});
console.log(tag, JSON.stringify(m));
await p.screenshot({path:`/downloads/hk-phone-${tag}.png`});
await b.close();
