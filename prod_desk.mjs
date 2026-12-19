import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox']});
for (const w of [1280, 900]) {
const p = await b.newPage(); await p.setViewport({width:w,height:800});
await p.goto('https://egyptiangoldenage.vercel.app/artist/umm',{waitUntil:'networkidle2'});
await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>{document.querySelector('.latin').scrollIntoView({block:'center'});});
await new Promise(r=>setTimeout(r,500));
console.log(w, JSON.stringify(await p.evaluate(()=>{
  const l=document.querySelector('.hk-launch'), h=document.querySelector('h1').getBoundingClientRect(), la=document.querySelector('.latin').getBoundingClientRect();
  const r=l?l.getBoundingClientRect():null;
  const hit=(a,b)=>a&&b&&!(a.right<b.left||a.left>b.right||a.bottom<b.top||a.top>b.bottom);
  return {launch:l?getComputedStyle(l).display:'absent', box:r&&{t:Math.round(r.top),l:Math.round(r.left),w:Math.round(r.width)}, h1:{r:Math.round(h.right),b:Math.round(h.bottom)}, latin:{r:Math.round(la.right),b:Math.round(la.bottom)}, overlapH1:hit(r,h), overlapLatin:hit(r,la)};
})));
if (w===1280) await p.screenshot({path:'/downloads/fixed-1280-umm.png'});
await p.close();
}
await b.close();
