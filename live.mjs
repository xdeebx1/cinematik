import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
async function shot(w,h,tag,q){
  const p=await b.newPage(); await p.setViewport({width:w,height:h,deviceScaleFactor:2});
  await p.goto('https://egyptiangoldenage.vercel.app/hakawati',{waitUntil:'networkidle2',timeout:60000});
  await new Promise(r=>setTimeout(r,800));
  const i=await p.$('input,textarea'); await i.type(q); await p.keyboard.press('Enter');
  await new Promise(r=>setTimeout(r,22000));
  const m=await p.evaluate(()=>{const r=e=>{const b=e.getBoundingClientRect();return {y:Math.round(b.y),h:Math.round(b.height),bottom:Math.round(b.bottom),w:Math.round(b.width)}};
    return {fig:document.querySelector('.hk-fig')&&r(document.querySelector('.hk-fig')), cap:document.querySelector('.hk-fig figcaption')&&r(document.querySelector('.hk-fig figcaption')),
      composer:document.querySelector('.hk-composer')&&r(document.querySelector('.hk-composer')), thread:document.querySelector('.hk-thread')&&r(document.querySelector('.hk-thread')),
      footer:!!document.querySelector('footer'), vh:innerHeight, text:(document.body.innerText||'').slice(-260)};});
  console.log(tag, JSON.stringify(m).slice(0,600));
  await p.screenshot({path:`/tmp/live-${tag}.png`});
  await p.close();
}
await shot(390,844,'phone','مين لحّن الأطلال؟');
await shot(1280,800,'desktop','إيه اللي عندكم عن سامية جمال؟');
// audio
const p=await b.newPage(); await p.setViewport({width:390,height:844});
for (const [path,label] of [['/artist/umm','narration'],['/song/ahwak','track'],['/song/atlal','pages']]) {
  await p.goto('https://egyptiangoldenage.vercel.app'+path,{waitUntil:'networkidle2',timeout:60000});
  const r=await p.evaluate(async()=>{const a=document.querySelector('audio'); if(!a) return {none:true};
    a.preload='metadata'; a.load();
    await new Promise(res=>{const t=setTimeout(res,15000); a.addEventListener('loadedmetadata',()=>{clearTimeout(t);res();},{once:true}); a.addEventListener('error',()=>{clearTimeout(t);res();},{once:true});});
    return {src:a.currentSrc,dur:Math.round(a.duration||0),err:a.error?a.error.code:null};});
  console.log(label, JSON.stringify(r));
}
await b.close();
