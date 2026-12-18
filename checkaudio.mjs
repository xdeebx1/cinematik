import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage(); await p.setViewport({width:390,height:844,deviceScaleFactor:2});
for (const path of ['/song/ahwak','/song/emta-el-zaman','/artist/umm']) {
  await p.goto('http://localhost:4180'+path,{waitUntil:'networkidle2',timeout:45000});
  const info=await p.evaluate(()=>{const a=document.querySelector('audio');return a?{src:a.currentSrc||a.src,dur:a.duration,ready:a.readyState}:null;});
  console.log(path, JSON.stringify(info));
  if(path==='/song/ahwak') await p.screenshot({path:'/tmp/ahwak.png'});
}
await b.close();
