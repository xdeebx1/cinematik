import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
const p=await b.newPage(); await p.setViewport({width:390,height:844,deviceScaleFactor:1});
await p.goto('http://localhost:4190/hakawati',{waitUntil:'networkidle2'});
const m1=await p.evaluate(()=>{const c=document.querySelector('.hk-composer'),t=document.querySelector('.hk-thread'),pg=document.querySelector('.hk-page');
 const r=e=>e?{top:Math.round(e.getBoundingClientRect().top),bottom:Math.round(e.getBoundingClientRect().bottom),h:Math.round(e.getBoundingClientRect().height)}:null;
 return {vh:innerHeight, htmlLock:document.documentElement.className, page:r(pg), thread:r(t), composer:r(c), bodyScroll:document.body.scrollHeight};});
console.log('empty',JSON.stringify(m1));
const input=await p.$('input,textarea'); if(input){await input.type('مين لحّن الأطلال؟'); await p.keyboard.press('Enter');}
await new Promise(r=>setTimeout(r,5000));
const m2=await p.evaluate(()=>{const c=document.querySelector('.hk-composer'),t=document.querySelector('.hk-thread');
 const r=e=>e?{top:Math.round(e.getBoundingClientRect().top),bottom:Math.round(e.getBoundingClientRect().bottom),h:Math.round(e.getBoundingClientRect().height)}:null;
 return {vh:innerHeight, page:r(document.querySelector('.hk-page')), thread:r(t), composer:r(c), threadScroll:t?{sh:t.scrollHeight,ch:t.clientHeight}:null};});
console.log('after',JSON.stringify(m2));
await p.screenshot({path:'/tmp/hk-phone-2.png'});
await b.close();
