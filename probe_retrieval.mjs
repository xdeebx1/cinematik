// يختبر طبقة الاسترجاع والتوجيه بدون مفتاح: يطبع الوقائع التي ستُرفق بالنموذج لكل سؤال.
import handler from './api/chat.js';
const qs = ['اهلا','مين لحّن الأطلال؟','مين غنّى الأطلال؟','مين كتب كلمات الأطلال؟','الأطلال لمين؟',
'إيه أشهر أفلام عزيزة أمير؟','هل تزوجت سعاد حسني عبد الحليم؟','إيه الموقف اللي إسماعيل ياسين اشتغل فيه؟',
'وريني صورة اسماعيل ياسين','هات لي بروفايل عادل إمام','إيه اللي عندكم عن سامية جمال؟','مين كانت من زوجات رشدي أباظة؟',
'الفرق بين أم كلثوم ومحمد عبد الوهاب','ام كلثوم ولا محمد عبد الوهاب مين احسن','وبعدين؟','عايز اكل ايه النهاردة'];
for (const q of qs) {
  const out = await new Promise((resolve) => {
    const res = { status(){return res;}, setHeader(){return res;}, json(o){resolve({json:o});return res;},
      write(c){res._b=(res._b||'')+c;return true;}, end(){resolve({text:res._b||''});return res;} };
    handler({method:'POST', body:{q}, headers:{}}, res).catch(e=>resolve({err:String(e)}));
    setTimeout(()=>resolve({timeout:true}), 20000);
  });
  console.log('Q:', q, '=>', JSON.stringify(out).slice(0,300));
}
