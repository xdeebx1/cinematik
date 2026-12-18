process.env.GEMINI_API_KEY='stub';
const rf=globalThis.fetch; let cap=null;
globalThis.fetch=async(u,o)=>{const s=String(u);
 if(s.includes('generativelanguage')){ if(s.includes('/models?')) return new Response(JSON.stringify({models:[{name:'models/gemini-flash-latest',supportedGenerationMethods:['generateContent']}]}),{status:200});
  cap=JSON.parse(o.body); return new Response('data: {"candidates":[{"content":{"parts":[{"text":"x"}]}}]}\n\n',{status:200});}
 return rf(u,o);};
const {default:h}=await import('./api/chat.js');
for (const q of ['مين لحّن الأطلال؟','الأطلال لمين؟']) {
 cap=null;
 await new Promise(r=>{const res={status(){return res},setHeader(){return res},json(){r();return res},write(){return true},end(){r();return res}};
  h({method:'POST',body:{q},headers:{}},res).then(r).catch(r); setTimeout(r,15000);});
 const t=cap?.contents?.[0]?.parts?.[0]?.text||'';
 console.log('=== '+q); console.log(t.split('سؤال الزائر')[0].split('\n').map(l=>l.slice(0,120)).join('\n'));
}
