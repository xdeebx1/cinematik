import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage(); await p.setViewport({width:390,height:844,deviceScaleFactor:2});
for (const path of ['/song/atlal','/song/qariat']) {
  await p.goto('http://localhost:4180'+path,{waitUntil:'networkidle2',timeout:45000});
  const r=await p.evaluate(async()=>{const a=document.querySelector('audio'); if(!a) return {none:true};
   a.preload='metadata'; a.load();
   await new Promise(res=>{const t=setTimeout(res,12000); a.addEventListener('loadedmetadata',()=>{clearTimeout(t);res();},{once:true}); a.addEventListener('error',()=>{clearTimeout(t);res();},{once:true});});
   return {src:a.currentSrc,dur:a.duration,ready:a.readyState,err:a.error?a.error.code:null};});
  console.log(path, JSON.stringify(r));
}
await b.close();
