process.env.GEMINI_API_KEY = 'stub-key';
const realFetch = globalThis.fetch;
let captured = null;
globalThis.fetch = async (url, opts) => {
  if (String(url).includes('generativelanguage')) {
    if (String(url).includes('/models?')) return new Response(JSON.stringify({models:[{name:'models/gemini-flash-latest',supportedGenerationMethods:['generateContent']}]}),{status:200,headers:{'content-type':'application/json'}});
    captured = JSON.parse(opts.body);
    const sse = 'data: {"candidates":[{"content":{"parts":[{"text":"رد تجريبي"}]}}]}\n\n';
    return new Response(sse,{status:200,headers:{'content-type':'text/event-stream'}});
  }
  return realFetch(url, opts);
};
const { default: handler } = await import('./api/chat.js');
const qs = ['مين لحّن الأطلال؟','مين غنّى الأطلال؟','مين كتب كلمات الأطلال؟','الأطلال لمين؟','إيه أشهر أفلام عزيزة أمير؟','إيه الموقف اللي إسماعيل ياسين اشتغل فيه؟','إيه اللي عندكم عن سامية جمال؟','مين كانت من زوجات رشدي أباظة؟','اهلا'];
for (const q of qs) {
  captured = null;
  await new Promise((resolve) => {
    const res = { status(){return res;}, setHeader(){return res;}, json(){resolve();return res;}, write(){return true;}, end(){resolve();return res;} };
    handler({method:'POST', body:{q}, headers:{}}, res).then(resolve).catch(resolve);
    setTimeout(resolve, 15000);
  });
  const u = captured?.contents?.[0]?.parts?.[0]?.text || '(none)';
  const arch = u.split('سؤال الزائر')[0].replace(/\n+/g,' | ').slice(0, 420);
  console.log('Q:', q, '\n   ', arch, '\n');
}
