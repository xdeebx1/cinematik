import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox']});
for (const [w,h,tag] of [[390,844,'390'],[1280,800,'1280']]) {
  const p = await b.newPage(); await p.setViewport({width:w,height:h});
  await p.goto('http://127.0.0.1:4191/artist/umm',{waitUntil:'networkidle2'});
  await new Promise(r=>setTimeout(r,400));
  await p.click('.shbtn');
  await new Promise(r=>setTimeout(r,350));
  console.log(tag, JSON.stringify(await p.evaluate(()=>{
    const bx=document.querySelector('.shbox').getBoundingClientRect();
    const items=[...document.querySelectorAll('.shlist a')].map(a=>{const r=a.getBoundingClientRect();return {t:a.textContent.trim(),w:Math.round(r.width),h:Math.round(r.height),svg:!!a.querySelector('svg')};});
    return {box:{l:Math.round(bx.left),r:Math.round(bx.right),w:Math.round(bx.width),h:Math.round(bx.height)}, vw:innerWidth, items};
  })));
  await p.screenshot({path:`/downloads/share-icons-${tag}.png`});
  await p.close();
}
await b.close();
