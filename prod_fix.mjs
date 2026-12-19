import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox']});
const urls = ['/artist/umm','/artist/halim','/artist/sunbati','/song/atlal','/film/wardaabyad'];
for (const u of urls){
  const p = await b.newPage();
  await p.setViewport({width:390,height:844});
  await p.goto('https://egyptiangoldenage.vercel.app'+u,{waitUntil:'networkidle2'});
  await new Promise(r=>setTimeout(r,500));
  await p.evaluate(()=>{ const n=document.querySelector('.name')||document.querySelector('h1'); n&&n.scrollIntoView({block:'center'}); });
  await new Promise(r=>setTimeout(r,500));
  const m = await p.evaluate(()=>{
    const l=document.querySelector('.hk-launch'), c=document.querySelector('.chatbtn');
    const n=(document.querySelector('.name')||document.querySelector('h1'));
    const r=l?l.getBoundingClientRect():null, nr=n?n.getBoundingClientRect():null;
    const hit=(a,b)=>a&&b&&!(a.right<b.left||a.left>b.right||a.bottom<b.top||a.top>b.bottom);
    // any fixed element overlapping the name?
    const fixed=[...document.querySelectorAll('body *')].filter(e=>getComputedStyle(e).position==='fixed'&&e.getBoundingClientRect().width>10);
    const over=fixed.filter(e=>hit(e.getBoundingClientRect(),nr)).map(e=>e.className||e.tagName);
    return {launch: l?getComputedStyle(l).display:'absent', chat: c?getComputedStyle(c).display:'absent',
      chatBox: c?{t:Math.round(c.getBoundingClientRect().top),l:Math.round(c.getBoundingClientRect().left),w:Math.round(c.getBoundingClientRect().width)}:null,
      nameVisible: !!nr && nr.top>=0 && nr.bottom<=844, fixedOverName: over};
  });
  console.log(u, JSON.stringify(m));
  await p.screenshot({path:`/downloads/fixed-${u.split('/')[2]}-390.png`});
  await p.close();
}
await b.close();
