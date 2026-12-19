import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox']});
const pages = ['halim','umm','sunbati'];
for (const id of pages){
  const p = await b.newPage();
  await p.setViewport({width:390,height:844,deviceScaleFactor:1});
  await p.goto(`http://127.0.0.1:4191/artist/${id}`, {waitUntil:'networkidle2'});
  await new Promise(r=>setTimeout(r,400));
  // scroll so the name block sits in view
  const info = await p.evaluate(()=>{
    const lat = document.querySelector('.lat, .name em, .name .lat') || null;
    const nameEl = document.querySelector('.name') || document.querySelector('h1');
    nameEl && nameEl.scrollIntoView({block:'center'});
    return {has:!!nameEl};
  });
  await new Promise(r=>setTimeout(r,500));
  const m = await p.evaluate(()=>{
    const box = el => el ? el.getBoundingClientRect() : null;
    const launch = document.querySelector('.hk-launch');
    const chat = document.querySelector('.chatbtn');
    const name = document.querySelector('.name') || document.querySelector('h1');
    const lat = document.querySelector('.lat');
    const cap = document.querySelector('.cap, .name .cap, .meta') ;
    const cs = launch ? getComputedStyle(launch) : null;
    const r = box(launch), n = box(name), l = box(lat), c = box(chat);
    const hit = (a,b)=> a&&b && !(a.right<b.left||a.left>b.right||a.bottom<b.top||a.top>b.bottom);
    return {
      launchDisplay: cs ? cs.display : 'none-elt',
      launchVisible: !!(r && r.width>0 && cs.display!=='none' && cs.opacity!=='0'),
      launchRect: r && {top:Math.round(r.top),left:Math.round(r.left),w:Math.round(r.width)},
      nameRect: n && {top:Math.round(n.top),bottom:Math.round(n.bottom),left:Math.round(n.left),right:Math.round(n.right)},
      latRect: l && {top:Math.round(l.top),bottom:Math.round(l.bottom),left:Math.round(l.left),right:Math.round(l.right)},
      chatRect: c && {top:Math.round(c.top),left:Math.round(c.left),w:Math.round(c.width)},
      chatDisplay: chat ? getComputedStyle(chat).display : 'absent',
      overlapLaunchName: hit(r,n), overlapLaunchLat: hit(r,l),
      scrollY: Math.round(scrollY)
    };
  });
  console.log(id, JSON.stringify(m));
  await p.screenshot({path:`/downloads/fix-390-${id}.png`});
  await p.close();
}
await b.close();
