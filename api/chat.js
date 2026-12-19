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
8. ممنوع آراء شخصية أو أحكام أخلاقية على الناس.
9. ممنوع تكتب أي سطر عن «بطاقة» أو «مرجع» أو «أرشيف سينماتيك» في آخر الرد — البطاقة بتظهر تلقائيًا تحت إجابتك، فمتكررهاش ومتعلنش عنها.
9أ. ممنوع تعتذر وممنوع تشرح نفسك وممنوع تتكلم عن الأرشيف أو عن اللي عنده أو مش عنده. لو الزائر صحّح لك أو قال إن البطاقة غلط، جاوب سؤاله الحقيقي عن الشخص في سطرين بالكتير، وبلا أي تعليق على أدائك أو على «كنت بقصد» أو «كنت بوضح». متقولش «حقك عليا» ولا «معلش» ولا «أنا أسف».
9ب. متتكلمش عن نفسك ولا عن قدراتك ولا عن إنك بتدور في سجل؛ الزائر عايز يعرف عن الشخص، مش عنك.
9و. لو الزائر طلب لينك أو صفحة، الرد سطر واحد قصير جدًا، وممنوع تكرار نبذة أو تفاصيل قالها الرد اللي قبله في نفس المحادثة.
9هـ. ممنوع تحط لينك من نفسك. لو حسيت إن لينك البروفايل أو الأعمال هينفع، ممكن آخر سطر يكون عرض قصير: «تحب أجبلك لينك البروفايل؟» — سطر واحد، اختياري، مش كل مرة.
9د. اللينكات بتظهر تلقائيًا تحت الرد، فممنوع تكتب أي رابط بنفسك. لو الزائر طلب رابط بروفايل أو صفحة أو أغنية، رد بسطر واحد قصير جدًا مش نبذة. ولو آخر رد في المحادثة كان عن نفس الشخص، متعيدش نفس النبذة — قول سطر واحد مختلف واللينك بيظهر تحته.
9ز. ممنوع تكتب أي لينك بصيغة ماركداون أو بين أقواس مربعة زي [رابط البروفايل] — اللينك بيظهر شيب تحت الرد لوحده.
9ج. ممنوع تكتب أي رابط أو JSON أو كود صورة في الرد، وممنوع ترفق صورة أو بطاقة من نفسك، وممنوع تقول إنك بتبعت صورة. لو حسيت إن صورة الشخص هتنفع، ممكن آخر سطر يكون عرض قصير زي «تحب أجبلك صورتها؟» — سطر واحد، اختياري، ومش لازم، ومتجددوش.
10. كمّل جملتك للآخر؛ ممنوع تقطع الرد في نص الكلام.`;


const bad = (res, code, msg) => res.status(code).json({ error: msg });

function setChatHeaders(res, { card, links, hasRecords }) {
  res.setHeader('x-hk-from', hasRecords ? 'archive' : 'general');
  if (card) {
    res.setHeader('x-hk-name', encodeURIComponent(card.ar));
    res.setHeader('x-hk-href', `/artist/${card.id}`);
    if (card.img) res.setHeader('x-hk-img', encodeURIComponent(card.img));
  }
  if (links && links.length) res.setHeader('x-hk-links', encodeURIComponent(JSON.stringify(links)));
}

const norm = s => String(s == null ? '' : s).toLowerCase()
  .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();

let INDEX = null;
function loadIndex() {
  if (INDEX) return INDEX;
  // النسخة المرفقة مع الفانكشن نفسه — مضمونة الوجود ومفيش شبكة في النص.
  try {
    INDEX = require('./archive-index.json');
    if (INDEX && INDEX.artists) return INDEX;
  } catch (e) { INDEX = null; }
  try {
    const path = require('node:path');
    INDEX = require(path.join(process.cwd(), 'public', 'archive-index.json'));
  } catch (e) { INDEX = null; }
  return INDEX;
}

const STOP = new Set(('مين من في فى على عن ايه إيه هو هي هى كان كانت اللي ده دي يا لو مع ولا بين الفرق اشهر أشهر ' +
  'افلام أفلام اغاني أغاني عندكم عندك لي لى هات وريني ورينى قولي قول ممكن سؤال حاجه حاجة امتى فين ازاي إزاي ليه كام هما ' +
  'اللى اللي إيه اية بتاع بتاعة حضرتك لو سمحت').split(/\s+/).filter(Boolean));
const VERBS = new Set(['لحن','لحّن','غنى','غنّى','غنت','غنوا','كتب','كلمات','الحان','ألحان','ألحانة','غناء','مؤلف','تأليف','اخراج','إخراج','مخرج','تمثيل','بطل','ابطال','أبطال']);

function retrieve(idx, q) {
  if (!idx) return { artists: [], works: [] };
  const nq = norm(q);
  const words = nq.split(' ').filter(w => w.length >= 3 && !STOP.has(w) && !VERBS.has(w));
  const byName = new Map(idx.artists.map(a => [a.ar, a]));
  const findPerson = (name) => {
    const n = norm(name || '');
    if (!n) return null;
    return idx.artists.find(a => [a.ar, a.en, ...(a.al || [])].map(norm).includes(n)) || null;
  };

  // 1) الأعمال: مطابقة العنوان أولًا، لأن سؤال «مين لحّن الأطلال» عن العمل مش عن شخص.
  const works = [];
  for (const w of [...(idx.songs || []), ...(idx.films || [])]) {
    const t = norm(w.ar);
    if (t.length >= 3 && words.length && nq.includes(t)) works.push(w);
  }
  works.splice(3);

  // 2) ناس مذكورين بالاسم في السؤال.
  const picked = new Map();
  for (const a of idx.artists) {
    const names = [a.ar, a.en, ...(a.al || [])].map(norm).filter(Boolean);
    let best = 0;
    for (const n of names) {
      if (n.length >= 3 && nq.includes(n)) best = Math.max(best, 100 + n.length);
      else for (const w of words) if (n.split(' ').includes(w)) best = Math.max(best, 40 + w.length);
    }
    if (best) picked.set(a.ar, a);
  }

  // 3) أصحاب العمل المطابق: المغني والملحّن والشاعر (أو المخرج للفيلم).
  for (const w of works) {
    for (const name of [w.singer, w.composer, w.lyricist, w.director].filter(Boolean)) {
      const person = findPerson(name);
      if (person && !picked.has(person.ar)) picked.set(person.ar, person);
    }
  }

  // 4) مفيش أي مطابقة اسم/عمل: دوّر في النبذات، بشرط 3 كلمات مختلفة على الأقل.
  if (!picked.size && !works.length) {
    const scored = idx.artists.map(a => {
      const t = norm((a.bio || '') + ' ' + (a.t || ''));
      const hits = words.filter(w => t.includes(w)).length;
      return { a, hits };
    }).filter(x => x.hits >= 3).sort((x, y) => y.hits - x.hits).slice(0, 2);
    for (const x of scored) picked.set(x.a.ar, x.a);
  }

  return { artists: [...picked.values()].slice(0, 4), works };
}

// البطاقة واللينكات بطلب فقط: طلب صريح، أو موافقة على عرض في آخر الرد السابق.
const ASK_CARD = /(هات|هاتي|عايز|عاوز|عايزة|ممكن|وريني|ورينى|ورّيني|جبلي|جبلى|جيبلي|اعرض|اطلع|طلع|ابعت|حط|ضيف|أضف)\s+(?:لي|لى|لنا|ليا)?\s*[^؟\n]{0,18}?(صور|صوره|صورة|كرت|بطاق|فوتو|بورترية)/u;
const AFFIRM = /^(ايوه|أيوه|ايوة|أيوة|اه|أه|تمام|ماشي|ماشى|موافق|يلا|اكيد|أكيد|طبعا|طبعل|yes|ok|okay|اوك|أوك)(?=\s|$|[،.!؟])/i;
const OFFER = /تحب\s+(?:أ|ا)?جبلك/;
const ASK_LINK = /(هات|هاتي|عايز|عاوز|عايزة|ممكن|وريني|ورينى|جبلي|جبلى|جيبلي|ابعت|اعرض|حط|ضيف|أضف)\s*(?:لي|لى|لنا|ليا)?\s*[^؟\n]{0,22}?(لينك|رابط|لينكات|روابط|بروفايل|صفحة|صفحه|أعمال|اعمال|أغنية|اغنية|أغاني|اغاني|فيلم|مسرحية|مسرحيات)/u;
const OFFER_LINK = /تحب\s+(?:أ|ا)?جبلك\s*(?:لينك|رابط)/;
const NEGATIVE = /^(لأ|لا|لأ شكرا|لا شكرا|لا شكرًا|مش عايز|مش عاوز|مش دلوقتي|بلاها|مش لازم|مش محتاج)(?=\s|$|[،.!؟])/i;

// الشخص المقصود: أطول مقطع متصل من اسم فنان مذكور في السؤال (اسم كامل أو جزء منه زي «عبد الحليم»).
function firstNamed(idx, q) {
  if (!idx || !idx.artists) return null;
  const nq = norm(q);
  if (!nq) return null;
  const words = nq.split(' ');
  const where = (w, from) => { for (let i = from; i < words.length; i++) if (words[i] === w) return i; return -1; };
  let best = null;
  for (const a of idx.artists) {
    for (const name of [a.ar, a.en, ...(a.al || [])].map(norm).filter(Boolean)) {
      const toks = name.split(' ').filter(Boolean);
      if (!toks.length) continue;
      for (let start = 0; start < toks.length; start++) {
        const at = where(toks[start], 0);
        if (at < 0) continue;
        let run = 1;
        while (start + run < toks.length && words[at + run] === toks[start + run]) run++;
        if (run < toks.length && run < 2) continue;
        const len = toks.slice(start, start + run).join(' ').length;
        if (!best || at < best.at || (at === best.at && len > best.len)) best = { a, at, len };
      }
    }
  }
  return best ? best.a : null;
}

// البطاقة تتبع موضوع السؤال نفسه، ومفيش أي رجوع لفنان تاني ولا وراثة من دور سابق.
function cardFor(idx, q, works) {
  const named = firstNamed(idx, q);
  if (named) return named.img ? named : null;
  for (const w of works || []) {
    if (!w || !w.singer) continue;
    const p = idx.artists.find(a => [a.ar, a.en, ...(a.al || [])].map(norm).includes(norm(w.singer)));
    if (p) return p.img ? p : null;
  }
  return null;
}

// لينكات الصفحات بتتولد من الفهرس، مش من الموديل: بروفايل / أعمال / أغنية / فيلم.
function linksFor(idx, q, context, force) {
  if (!idx) return [];
  const wants = force ? true : /(رابط|لينك|لينكات|روابط|بروفايل|صفحة|صفحه|أعمال|اعمال|فيلموغرافيا|أغاني|اغاني|أغنية|اغنية|فيلم|مسرحية|مسرحيات)/u.test(q);
  if (!wants) return [];
  const nq = norm(q);
  const hit = list => (list || []).find(w => { const t = norm(w.ar); return t.length >= 3 && nq.includes(t); });
  const song = hit(idx.songs);
  const film = hit(idx.films);
  const person = firstNamed(idx, q)
    || (song && song.singer ? idx.artists.find(a => norm(a.ar) === norm(song.singer)) : null)
    || (film && film.director ? idx.artists.find(a => norm(a.ar) === norm(film.director)) : null)
    || (context ? firstNamed(idx, context) : null)
    || null;
  const out = [];
  const singer = song && song.singer ? idx.artists.find(a => norm(a.ar) === norm(song.singer)) : null;
  if (song) out.push({ label: `أغنية ${song.ar}`, href: `/song/${song.id}`, img: singer && singer.img ? singer.img : null, cap: song.singer || song.ar });
  else if (film) out.push({ label: `فيلم ${film.ar}`, href: `/film/${film.id}`, img: null, cap: film.ar });
  if (person) {
    const wantsWorks = /(أعمال|اعمال|فيلموغرافيا)/u.test(q);
    out.push({ label: `${wantsWorks ? 'أعمال' : 'بروفايل'} ${person.ar}`, href: `/artist/${person.id}`, img: person.img || null, cap: person.ar });
  }
  return out.slice(0, 3);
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
  const history = Array.isArray(body?.history) ? body.history.slice(-8) : [];
  if (!q) return bad(res, 400, 'empty');

  const historyText = history.map(h => `${h.role === 'user' ? 'الزائر' : 'حكواتي'}: ${String(h.text).slice(0, 300)}`).join('\n');
  const idx = loadIndex();
  const rec = retrieve(idx, `${q} ${history.map(h => h.text).join(' ')}`);
  const hasRecords = rec.artists.length > 0 || rec.works.length > 0;
  const fmtArtist = a => `• ${a.ar}${a.en ? ` (${a.en})` : ''} — ${a.y || 'سنوات غير محددة'}${a.bp ? ` — مولده: ${a.bp}` : ''}\n  ${a.t}\n  وقائع من سيرته (للاستخدام كسياق، مش للنسخ): ${String(a.bio || '').slice(0, 900)}\n  عنده بطاقة في الأرشيف: ${a.img ? 'نعم' : 'لا'}`;
  const archiveBlock = hasRecords
    ? `وقائع من أرشيف سينماتيك لها علاقة بالسؤال (سياق للفهم، والإجابة منك):\n${rec.artists.map(fmtArtist).join('\n')}\n${rec.works.map(w => `• ${w.ar}${w.year ? ` (${w.year})` : ''}${w.singer ? ` — غناء: ${w.singer}` : ''}${w.composer ? ` — تلحين: ${w.composer}` : ''}${w.lyricist ? ` — كلمات: ${w.lyricist}` : ''}${w.director ? ` — إخراج: ${w.director}` : ''}`).join('\n')}`
    : `مفيش وقائع مطابقة في الأرشيف. جاوب من معرفتك العامة عادي، وبلا أي تنبيه عن الأرشيف.`;

  const TONE = 'قاعدة إلزامية: ابدأ إجابتك على طول بالمعلومة عن الشخص. ممنوع أي اعتذار (حقك عليا، معلش، آسف) وممنوع الكلام عن الأرشيف أو البطاقات أو عن نفسك أو عن إنك كنت بتوضح حاجة.';
  const userText = `${archiveBlock}\n\n${historyText ? `سياق الحوار السابق:\n${historyText}\n\n` : ''}سؤال الزائر: ${q}\n\n${TONE}`;

  const prevBot = [...history].reverse().find(h => h.role !== 'user');
  const lastBotText = prevBot ? String(prevBot.text || '') : '';
  const asked = ASK_CARD.test(q);
  const accepted = AFFIRM.test(q.trim()) && OFFER.test(lastBotText);
  const card = (asked || accepted)
    ? (cardFor(idx, q, rec.works) || cardFor(idx, historyText, []))
    : null;
  const acceptedLink = AFFIRM.test(q.trim()) && OFFER_LINK.test(lastBotText);
  const askedLink = ASK_LINK.test(q) || acceptedLink;
  const links = askedLink ? linksFor(idx, q, lastBotText, acceptedLink) : [];

  // رفض العرض: سطر قصير، من غير شيب ومن غير عرض جديد.
  const declined = NEGATIVE.test(q.trim()) && OFFER_LINK.test(lastBotText);
  if (declined) {
    res.status(200);
    res.setHeader('content-type', 'text/plain; charset=utf-8');
    res.setHeader('cache-control', 'no-store');
    res.setHeader('x-hakawati-model', 'direct');
    setChatHeaders(res, { card: null, links: [], hasRecords });
    res.write('تمام، تحت أمرك.');
    return res.end();
  }

  // طلب لينك لنفس الشخص اللي الرد اللي فات اتكلم عنه: سطر واحد قصير بدل نفس النبذة.
  const prevPerson = firstNamed(idx, lastBotText);
  const prevSong = (idx && idx.songs || []).find(w => lastBotText && norm(lastBotText).includes(norm(w.ar)));
  const prevKey = prevPerson ? `/artist/${prevPerson.id}` : (prevSong ? `/song/${prevSong.id}` : null);
  const curKey = links.length ? links[0].href : null;
  if (askedLink && curKey && prevKey && curKey === prevKey) {
    const label = links[0].label.replace(/^بروفايل\s+/u, '');
    const line = `اتفضل، دي صفحة ${label}.`;
    res.status(200);
    res.setHeader('content-type', 'text/plain; charset=utf-8');
    res.setHeader('cache-control', 'no-store');
    res.setHeader('x-hakawati-model', 'direct');
    setChatHeaders(res, { card: null, links, hasRecords });
    res.write(line);
    return res.end();
  }

  // عرض لينك البروفايل: حتمي، مرة واحدة لكل شخص في المحادثة، وبس لو الرد مفيهوش شيب ولا كارت.
  const OFFER_LINE = '\n\nتحب أجبلك لينك البروفايل؟';
  const appendOffer = () => {
    if (card || links.length) return;
    const person = firstNamed(idx, q) || firstNamed(idx, full);
    if (!person) return;
    if (/تحب\s+(?:أ|ا)?جبلك\s+لينك/u.test(full)) return;
    const already = history.some(h => h.role !== 'user' && /تحب\s+(?:أ|ا)?جبلك\s+لينك\s+البروفايل/u.test(String(h.text || '')) && norm(String(h.text || '')).includes(norm(person.ar)));
    if (already) return;
    res.write(OFFER_LINE);
  };

  let full = '';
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
          generationConfig: { temperature: 0.25, maxOutputTokens: 900, topP: 0.9, thinkingConfig: { thinkingBudget: 0 } },
        }),
      });
    } catch (e) { clearTimeout(to); lastStatus = 502; continue; }
    if (r.status === 404) { clearTimeout(to); lastStatus = 404; continue; }
    if (!r.ok) { clearTimeout(to); lastStatus = r.status === 429 ? 429 : 502; continue; }

    res.status(200);
    res.setHeader('content-type', 'text/plain; charset=utf-8');
    res.setHeader('cache-control', 'no-store');
    res.setHeader('x-hakawati-model', model);
    setChatHeaders(res, { card, links, hasRecords });
    let buf = '';
    let out = '';
    let started = false;
    const APOLOGY = /^\s*(حقك عليا|حقك على عيني|معلش|أنا آسف|انا اسف|أنا أسف|آسف|اسف|أعتذر|اعتذر)/u;
    const clean = t => t
      .replace(/\[[^\]]*\]\([^)]*\)/gu, ' ')
      .replace(/\[[^\]]*(?:رابط|لينك|بروفايل|صفحة|بطاقة)[^\]]*\]/gu, ' ')
      .replace(/\{[^{}]*\}/gu, ' ')
      .replace(/https?:\/\/[^\s"'}]+/gu, ' ')
      .replace(/[ \t]{2,}/gu, ' ');
    const stripApology = t => {
      if (!APOLOGY.test(t)) return t;
      const cut = t.search(/[.!؟\n]/u);
      if (cut >= 0 && cut <= 110) return t.slice(cut + 1).replace(/^\s+/u, '');
      return t.replace(APOLOGY, '').replace(/^[\s،,]+/u, '');
    };
    const emit = txt => {
      if (!txt) return;
      out += txt;
      if (!started) {
        if (APOLOGY.test(out)) { if (!/[.!؟\n]/u.test(out) && out.length < 140) return; }
        else if (out.length < 8) return;
        out = stripApology(out);
        started = true;
      }
      if (/\{|https?:\/\/|\[/u.test(out)) return;
      if (out.length > 200) { const cut = out.length - 200; const piece = out.slice(0, cut); full += piece; res.write(piece); out = out.slice(cut); }
    };
    const flushTail = () => { if (out) { const c = clean(out); if (c) { full += c; res.write(c); } out = ''; } };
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
            for (const p2 of parts) if (p2.text) emit(p2.text);
          } catch {}
        }
      }
    } catch (e) { /* انقطاع في نص الستريم */ }
    flushTail();
    appendOffer();
    clearTimeout(to);
    return res.end();
  }
  return bad(res, lastStatus, 'upstream_failed');
}

module.exports = handler;
module.exports.cardFor = cardFor;
module.exports.linksFor = linksFor;
