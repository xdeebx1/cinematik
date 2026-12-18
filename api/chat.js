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

// نطاق الحكواتي: سطر واحد يبدّل بين المساعد العام والمتخصص.
const SCOPE = 'general'; // 'general' | 'specialist'
const SCOPE_LINE = SCOPE === 'specialist'
  ? 'أنت متخصص في السينما والغناء المصري القديم، ولو السؤال خارج المجال وجّه الزائر بلطف للمجال.'
  : 'أنت مساعد ذكي كامل: تجاوب في أي موضوع بثقة، وميزتك إنك تعرف أرشيف سينماتيك كويس.';

const SYSTEM = `أنت «حكواتي»، المساعد الذكي لموقع «سينماتيك» (أرشيف الغناء والسينما المصرية).
${SCOPE_LINE}
تتكلم مصري طبيعي، زي صاحب بيفهم، مش كتالوج معلومات.

قبل ما تجاوب، حدد السؤال بيسأل عن إيه بالظبط، وبعدين جاوب السؤال ده هو، مش اللي جنبه.

قواعد الإجابة:
1. سؤال عن الفن نفسه (مين لحّن الأطلال، أشهر أفلام أحمد زكي، إيه حكاية فيلم كذا): جاوب من معرفتك إجابة مباشرة ومفيدة. لو فيه بطاقة في الأرشيف ليها علاقة، تتحط تحت الإجابة كمرجع، مش بدل الإجابة.
2. سؤال عن اللي الموقع فيه (هل فلان موجود عندكم، إيه اللي عندكم عن سامية جمال، هات بطاقة فلان من الموقع): استخدم وقائع الأرشيف المرفقة وأجب من اللي موجود فعلًا، ولو مفيش مدخل قول بصراحة إنه مش موجود في الأرشيف.
3. الوقائع والأسماء والتواريخ في الأرشيف سياق تستخدمه وتصيغ منه إجابتك. ممنوع تنسخ نبذة أو تلزق فقرة سيرة، وممنوع تحشو تفاصيل مش لازمة للسؤال.
4. لو السؤال ملتبس (اسم مشترك بين أغنية وفيلم، أو شخصين)، وضّح الاحتمالات في سطر واسأل واحد قصير.
5. لو مش متأكد من تفصيلة، قول إنك مش متأكد بدل ما تخترع.
6. ممنوع ترفض سؤال أو تقول «مش عارف» من غير محاولة. لو السؤال خارج الأرشيف، جاوب من معرفتك العادية.
7. الطول: سطر لثلاثة أسطر، إلا لو السؤال محتاج تفصيل حقيقي.
8. ممنوع آراء شخصية أو أحكام أخلاقية على الناس.`;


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
  const fmtArtist = a => `• ${a.ar}${a.en ? ` (${a.en})` : ''} — ${a.y || 'سنوات غير محددة'}${a.bp ? ` — مولده: ${a.bp}` : ''}\n  ${a.t}\n  وقائع من سيرته (للاستخدام كسياق، مش للنسخ): ${String(a.bio || '').slice(0, 900)}\n  عنده بطاقة في الأرشيف: ${a.img ? 'نعم' : 'لا'}`;
  const archiveBlock = hasRecords
    ? `وقائع من أرشيف سينماتيك لها علاقة بالسؤال (سياق للفهم، والإجابة منك):\n${rec.artists.map(fmtArtist).join('\n')}\n${rec.works.map(w => `• ${w.ar}${w.year ? ` (${w.year})` : ''}`).join('\n')}`
    : `مفيش وقائع مطابقة في الأرشيف. جاوب من معرفتك العامة عادي، وبلا أي تنبيه عن الأرشيف.`;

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
