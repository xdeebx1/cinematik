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

const SYSTEM = `أنت «حكواتي»، المساعد الذكي لموقع «سينماتيك» (أرشيف الغناء والسينما المصرية).
أنت مساعد ذكاء اصطناعي كامل: تعرف ما تعرفه، وتتكلم في أي موضوع، وتشرح وتقارن وتفصّل.
ميزتك الإضافية إنك تعرف أرشيف سينماتيك كويس: الفنانين والأفلام والأغاني والصور.
قواعد:
1. لو السؤال عن شخص أو فيلم أو أغنية موجودة في «وقائع الأرشيف» المرفقة، استخدم الوقائع دي لأنها الأدق والأقرب لصوت الموقع، واذكر تفاصيلها (السنوات، المكان، الأعمال).
2. غير كده، جاوب عادي من معرفتك العامة كأي مساعد ذكي، بلا تحفظ وبلا تنبيهات عن حدود الأرشيف، وبلا جملة «مش من الأرشيف».
3. ما تخترعش تفاصيل: لو مش متأكد قول إنك مش متأكد، واسأل سؤال توضيحي قصير.
4. نبرتك: مصري مهذب، مباشر، مفيد، من سطر لثلاثة أسطر إلا لو الموضوع يستاهل تفصيل.
5. ممنوع الآراء الشخصية أو الأحكام الأخلاقية على الناس.`;

const bad = (res, code, msg) => res.status(code).json({ error: msg });

const norm = s => String(s == null ? '' : s).toLowerCase()
  .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();

let INDEX = null;
async function loadIndex() {
  if (INDEX) return INDEX;
  const base = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000';
  try {
    const r = await fetch(`${base}/archive-index.json`, { cache: 'no-store' });
    if (r.ok) INDEX = await r.json();
  } catch (e) { INDEX = null; }
  return INDEX;
}

function retrieve(idx, q) {
  if (!idx) return { artists: [], works: [] };
  const nq = norm(q);
  const words = nq.split(' ').filter(w => w.length >= 3);
  const scoreArtist = a => {
    const names = [a.ar, a.en, ...(a.al || [])].map(norm).filter(Boolean);
    let best = 0;
    for (const n of names) if (nq.includes(n)) best = Math.max(best, 100 + n.length);
    if (!best) for (const n of names) for (const w of words) if (n.split(' ').includes(w)) best = Math.max(best, 40 + w.length);
    if (!best) {
      const t = norm(a.bio + ' ' + a.t);
      const hit = words.filter(w => t.includes(w)).length;
      if (hit >= 2) best = hit * 8;
    }
    return best;
  };
  const artists = idx.artists.map(a => ({ a, s: scoreArtist(a) })).filter(x => x.s > 0).sort((x, y) => y.s - x.s).slice(0, 3).map(x => x.a);
  const works = [];
  for (const w of [...idx.films, ...idx.songs]) {
    const t = norm(w.ar);
    if (t.length >= 3 && (nq.includes(t) || t.includes(nq))) works.push(w);
    if (works.length >= 3) break;
  }
  return { artists, works };
}

async function handler(req, res) {
  try {
    return await run(req, res);
  } catch (e) {
    try { return bad(res, 500, 'crash:' + String(e && e.message || e).slice(0, 120)); } catch (e2) { return; }
  }
}

async function run(req, res) {
  if (req.method !== 'POST') return bad(res, 405, 'method');
  const key = process.env.GEMINI_API_KEY;
  if (!key) return bad(res, 503, 'no_key');

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const q = String(body?.q || '').slice(0, 500);
  const archive = body?.archive || {};
  const history = Array.isArray(body?.history) ? body.history.slice(-4) : [];
  if (!q) return bad(res, 400, 'empty');

  const historyText = history.map(h => `${h.role === 'user' ? 'الزائر' : 'حكواتي'}: ${String(h.text).slice(0, 300)}`).join('\n');
  const idx = await loadIndex();
  const rec = retrieve(idx, `${q} ${history.map(h => h.text).join(' ')}`);
  const hasRecords = rec.artists.length > 0 || rec.works.length > 0;
  const fmtArtist = a => `• ${a.ar}${a.en ? ` (${a.en})` : ''} — ${a.y || 'سنوات غير محددة'}${a.bp ? ` — مولده: ${a.bp}` : ''}\n  ${a.t}\n  سيرة: ${a.bio}\n  له صورة في الأرشيف: ${a.img ? 'نعم' : 'لا'}`;
  const archiveBlock = hasRecords
    ? `وقائع الأرشيف المطابقة للسؤال (استخدمها لو السؤال عنهم):\n${rec.artists.map(fmtArtist).join('\n')}\n${rec.works.map(w => `• ${w.ar}${w.year ? ` (${w.year})` : ''}`).join('\n')}`
    : `مفيش وقائع مطابقة في الأرشيف. لو عندك معرفة عامة موثوقة عن السؤال، جاوب وابدأ بـ«(مش من الأرشيف)»، وإلا قول إن ده مش متاح.`;

  const userText = `${archiveBlock}\n\n${historyText ? `سياق الحوار السابق:\n${historyText}\n\n` : ''}سؤال الزائر: ${q}`;

  const models = await pickModel(key);
  if (!models.length) return bad(res, 503, 'no_model');
  let lastStatus = 502;
  for (const model of models) {
    const ac = new AbortController();
    const to = setTimeout(() => ac.abort(), 25000);
    let r;
    try {
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${encodeURIComponent(key)}`, {
        method: 'POST',
        signal: ac.signal,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM }] },
          contents: [{ role: 'user', parts: [{ text: userText }] }],
          generationConfig: { temperature: 0.25, maxOutputTokens: 400, topP: 0.9 },
        }),
      });
    } catch (e) { clearTimeout(to); lastStatus = 502; continue; }
    if (r.status === 404) { clearTimeout(to); lastStatus = 404; continue; }
    if (!r.ok) { clearTimeout(to); lastStatus = r.status === 429 ? 429 : 502; continue; }

    res.status(200);
    res.setHeader('content-type', 'text/plain; charset=utf-8');
    res.setHeader('cache-control', 'no-store');
    res.setHeader('x-hakawati-model', model);
    const top = rec.artists[0];
    res.setHeader('x-hk-from', hasRecords ? 'archive' : 'general');
    if (top) {
      res.setHeader('x-hk-name', encodeURIComponent(top.ar));
      res.setHeader('x-hk-href', `/artist/${top.id}`);
      if (top.img) res.setHeader('x-hk-img', encodeURIComponent(top.img));
    }
    let buf = '';
    try {
      for await (const chunk of r.body) {
        buf += Buffer.from(chunk).toString('utf8');
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        for (const line of lines) {
          const t = line.trim();
          if (!t.startsWith('data:')) continue;
          const payload = t.slice(5).trim();
          if (!payload || payload === '[DONE]') continue;
          try {
            const j = JSON.parse(payload);
            const parts = j?.candidates?.[0]?.content?.parts || [];
            for (const p2 of parts) if (p2.text) res.write(p2.text);
          } catch {}
        }
      }
    } catch (e) { /* انقطاع في نص الستريم */ }
    clearTimeout(to);
    return res.end();
  }
  return bad(res, lastStatus, 'upstream_failed');
}

module.exports = handler;
