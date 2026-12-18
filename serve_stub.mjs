import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const ROOT='/tmp/bot/dist';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg'};
const ANSWER='رياض السنباطي هو اللي لحّن «الأطلال»، والكلمات لإبراهيم ناجي، وأدّتها أم كلثوم سنة ١٩٦٦.';
http.createServer((req,res)=>{
  if(req.url.startsWith('/api/chat')){
    res.writeHead(200,{'content-type':'text/plain; charset=utf-8','cache-control':'no-store',
      'x-hk-from':'archive','x-hk-name':encodeURIComponent('أم كلثوم'),'x-hk-href':'/artist/umm','x-hk-img':encodeURIComponent('/images/artist-umm.jpg')});
    let i=0; const t=setInterval(()=>{ if(i>=ANSWER.length){clearInterval(t);res.end();return;} res.write(ANSWER.slice(i,i+6)); i+=6; },120);
    req.on('close',()=>clearInterval(t)); return;
  }
  let p=decodeURIComponent(req.url.split('?')[0]);
  let f=path.join(ROOT,p);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()) f=path.join(ROOT,p,'index.html');
  if(!fs.existsSync(f)) f=path.join(ROOT,'404.html');
  res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});
  fs.createReadStream(f).pipe(res);
}).listen(4190,()=>console.log('stub on 4190'));
