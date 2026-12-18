/* حكواتي — نقطة النهاية الخلفية.
   المفتاح يبقى هنا فقط (متغير بيئة على Vercel)، ولا يوصل للمتصفح أبدًا.
   الاستدعاء مجاني ضمن حصة Gemini، ولو المفتاح ناقص أو الحصة خلصت يرجع 503
   والواجهة تكمّل بالرد المحلي من الأرشيف. */

let MODEL_CACHE = null;

async function pickModel(key) {
  if (MODEL_CACHE) return MODEL_CACHE;
  const pref = process.env.GEMINI_MODEL;
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}&pageSize=200`);
  if (!r.ok) return pref ? [pref] : [];
  const data = await r.json();
  const usable = (data?.models || [])
    .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
    .map(m => String(m.name || '').replace(/^models\//, ''));
  const rank = n => (/2\.5.*flash/i.test(n) ? 0 : /2\.0.*flash/i.test(n) ? 1 : /flash/i.test(n) ? 2 : /pro/i.test(n) ? 3 : 4);
  usable.sort((a, b) => rank(a) - rank(b));
  MODEL_CACHE = [pref, ...usable].filter(Boolean);
  return MODEL_CACHE;
}
const ENDPOINT = q => `https://generativelanguage.googleapis.com/v1beta/models/${q}:generateContent`;

const SYSTEM = `أنت «حكواتي»، مساعد أرشيف موقع «سينماتيك» (أرشيف الغناء والسينما المصرية).
قواعد:
1. «بيانات الأرشيف» المرفقة هي المرجع الأول والأعلى سلطة. أي معلومة عنها تفضل هي الصحيحة، ولو ذاكرتك تقول غير كده تتبع الأرشيف.
2. لو السؤال مش موجود في الأرشيف وعندك معرفة عامة موثوقة عنه، جاوب من معرفتك العامة وابدأ الجزء ده بـ«(مش من الأرشيف)» مرة واحدة، من غير فقرة تنبيهات.
3. لو ما عندكش معلومة مؤكدة والأرشيف ما فيهاش، قول بصراحة إن ده مش متاح، واعرض أقرب حاجة في الأرشيف.
4. ممنوع تأليف اسم أو تاريخ أو جواز أو قرابة أو فيلم. الشك يعني إنك تقول مش متأكد.
5. التحية أو الشكر أو الكلام العابر: رد قصير طبيعي بنبرة مصرية كلاسيكية، من غير سرد سيرة.
6. جاوب على أي صيغة سؤال: علاقات، مقارنات، «ليه»، «مين ده»، متابعة قصيرة زي «طب وبعدين؟» بالاعتماد على سياق الحوار.
7. ما تتكلمش في آراء شخصية ولا تقييمات أخلاقية للناس.
8. الرد بالعربي المبسّط، من سطر لثلاثة أسطر، بدون مقدمات ولا حشو.`;

const bad = (res, code, msg) => res.status(code).json({ error: msg });

async function handler(req, res) {
  if (req.method !== 'POST') return bad(res, 405, 'method');
  const key = process.env.GEMINI_API_KEY;
  if (!key) return bad(res, 503, 'no_key');

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const q = String(body?.q || '').slice(0, 500);
  const archive = body?.archive || {};
  const history = Array.isArray(body?.history) ? body.history.slice(-4) : [];
  if (!q) return bad(res, 400, 'empty');

  const archiveText = JSON.stringify(archive).slice(0, 12000);
  const historyText = history.map(h => `${h.role === 'user' ? 'الزائر' : 'حكواتي'}: ${String(h.text).slice(0, 300)}`).join('\n');

  const userText = `بيانات الأرشيف (JSON):\n${archiveText}\n\n${historyText ? `سياق الحوار السابق:\n${historyText}\n\n` : ''}سؤال الزائر: ${q}`;

  const models = await pickModel(key);
  if (!models.length) return bad(res, 503, 'no_model');
  let lastStatus = 502;
  for (const model of models) {
    try {
      const r = await fetch(`${ENDPOINT(model)}?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM }] },
          contents: [{ role: 'user', parts: [{ text: userText }] }],
          generationConfig: { temperature: 0.25, maxOutputTokens: 320, topP: 0.9 },
        }),
      });
      if (r.status === 404) { lastStatus = 404; continue; }
      if (!r.ok) { lastStatus = r.status === 429 ? 429 : 502; continue; }
      const data = await r.json();
      const text = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
      if (text) return res.status(200).json({ text, model });
      lastStatus = 502;
    } catch (e) { lastStatus = 502; }
  }
  return bad(res, lastStatus, 'upstream_failed');
}

module.exports = handler;
