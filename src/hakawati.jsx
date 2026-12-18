import React, { useEffect, useMemo, useRef, useState } from 'react';
import { A, F as FILMS, S as SONGS, P as PLAYS } from './data';
import { worksOf, searchAll, stats, birthYear } from './relations';
import { narrationAudio } from './audio';
import { navigate } from './router';
import './hakawati.css';

/* اسم البوت في مكان واحد: تغييره هنا يكفي. */
export const BOT_NAME = 'حكواتي';
export const BOT_SUB = 'مساعد أرشيف سينماتيك';

/* ---------- تطبيع عربي ---------- */
const norm = s => String(s == null ? '' : s).toLowerCase()
  .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[^\p{L}\p{N}\s]/gu, ' ')
  .replace(/\s+/g, ' ').trim();

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const ar = n => String(n).replace(/\d/g, d => AR_DIGITS[d]);

/* ---------- فهرس الأسماء ---------- */
const NAMES = [];
for (const a of A) {
  const keys = [a.ar, a.en, ...(a.aliases || [])].filter(Boolean);
  for (const k of keys) {
    const n = norm(k);
    if (n.length >= 3) NAMES.push({ id: a.id, n });
  }
}
const AM = Object.fromEntries(A.map(a => [a.id, a]));
const FM = Object.fromEntries(FILMS.map(f => [f.id, f]));
const SM = Object.fromEntries(SONGS.map(s => [s.id, s]));

const textOf = a => {
  const parts = [a.t, ...(Array.isArray(a.bio) ? a.bio : [a.bio])].filter(Boolean);
  return parts.join('\n');
};

/* ---------- نوايا ---------- */
const has = (q, ...words) => words.some(w => q.includes(norm(w)));

function findArtist(q) {
  const nq = norm(q);
  let best = null;
  for (const { id, n } of NAMES) {
    if (nq.includes(n)) {
      if (!best || n.length > best.len) best = { id, len: n.length };
    }
  }
  if (best) return best.id;
  // كلمة واحدة من الاسم (مثلاً «حليم»)
  const words = nq.split(' ').filter(w => w.length >= 3);
  for (const w of words) {
    const hit = NAMES.find(x => x.n.split(' ').includes(w));
    if (hit) return hit.id;
  }
  return null;
}

function workList(id, kinds) {
  const ws = worksOf(id) || [];
  return ws.filter(w => !kinds || kinds.includes(w.kind));
}

function fmtList(items, max = 8) {
  const shown = items.slice(0, max);
  let s = shown.join('، ');
  if (items.length > max) s += `، وغيرها ${ar(items.length - max)}`;
  return s;
}

function answerFor(q, ctx, getImage) {
  const nq = norm(q);
  if (!nq) return { text: 'اكتب سؤالك وأنا أحكي لك من الأرشيف.' };

  /* تحية */
  const firstTok = nq.split(' ')[0];
  const GREET = new Set(['اهلا','اهلن','اهلين','مرحبا','مرحبتين','السلام','سلام','هاي','هلا','ازيك','ازيكم','صباح','مساء','hello','hi','هاي']);
  const isGreeting = GREET.has(firstTok) || nq === 'السلام عليكم' || nq.startsWith('السلام عليكم') || nq.startsWith('صباح الخير') || nq.startsWith('مساء الخير');
  if (isGreeting && nq.split(' ').length <= 4) {
    return { text: `أهلًا بك. أنا ${BOT_NAME}، أحكي لك من أرشيف سينماتيك: ${ar(stats.artists)} فنان، ${ar(stats.films)} فيلم، ${ar(stats.songs)} أغنية. اسأل عن أي اسم أو عمل.` };
  }
  if (has(nq, 'بتعمل ايه', 'تقدر تعمل', 'ساعدني', 'مساعدة', 'انت مين', 'مين انت')) {
    return { text: `أنا ${BOT_NAME}. أجيب من أرشيف الموقع نفسه: سيرة أي فنان، أعماله وأفلامه وأغانيه، من شاركه العمل، سنوات ميلاده ووفاته، والتعليق الصوتي لو موجود. اسأل مثلًا: «حكاية عباس البليدي» أو «أغاني عبد الحليم».` };
  }

  /* أعداد */
  if (has(nq, 'كام فنان', 'عدد الفنانين', 'كام شخصيه', 'كام شخصية')) {
    return { text: `في الأرشيف ${ar(stats.artists)} فنانًا، و${ar(stats.films)} فيلمًا، و${ar(stats.songs)} أغنية.` };
  }
  if (has(nq, 'كام اغنية', 'عدد الاغاني', 'كام اغنية')) {
    return { text: `في الأرشيف ${ar(stats.songs)} أغنية موثقة.` };
  }

  /* فنان */
  const id = findArtist(q) || (has(nq, 'هو', 'هي', 'بتاعه', 'بتاعها', 'اغانيه', 'اغانيها', 'افلامه', 'افلامها') ? ctx.artist : null);
  if (id) {
    const a = AM[id];
    ctx.artist = id;
    const siteSongs = (a.w || []).filter(k => k.startsWith('s:')).map(k => SM[k.slice(2)]).filter(Boolean);
    const siteFilms = (a.w || []).filter(k => k.startsWith('f:')).map(k => FM[k.slice(2)]).filter(Boolean);
    const ws = workList(id);
    const songs = siteSongs.length ? siteSongs.map(x => ({ title: x.title || x.ar, year: x.year })) : ws.filter(w => w.kind === 'أغنية');
    const films = siteFilms.length ? siteFilms.map(x => ({ title: x.title || x.ar, year: x.year })) : ws.filter(w => w.kind === 'فيلم');

    if (has(nq, 'اغاني', 'اغنية', 'غنى', 'غنّى', 'سمعني', 'اطلب')) {
      if (songs.length) return { text: `${a.ar}: عندنا ${ar(songs.length)} أغنية في الأرشيف، منها ${fmtList(songs.map(s => s.title))}.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` } };
      return { text: `مفيش أغاني مسجّلة لـ${a.ar} في الأرشيف.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` } };
    }
    if (has(nq, 'افلام', 'فيلم', 'اشتغل', 'اعمال', 'مسرح')) {
      if (films.length) return { text: `${a.ar}: ${ar(films.length)} عملًا سينمائيًا في الأرشيف، منها ${fmtList(films.map(f => `${f.title}${f.year ? ` (${ar(f.year)})` : ''}`))}.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` } };
      if (ws.length) return { text: `${a.ar}: ${ar(ws.length)} عملًا موثقًا في الأرشيف، منها ${fmtList(ws.map(w => w.title))}.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` } };
      return { text: `مفيش أعمال مفصّلة لـ${a.ar} في الأرشيف لحد الآن.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` } };
    }
    if (has(nq, 'اتولد', 'مولود', 'الميلاد', 'فين اتولد', 'مكان الميلاد')) {
      const by = birthYear(a);
      return { text: `${a.ar}: ${a.birthPlace ? `اتولد في ${a.birthPlace}` : 'مكان الميلاد مش موثق عندنا'}${by ? `، سنة ${ar(by)}` : ''}.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` } };
    }
    if (has(nq, 'مات', 'توفي', 'توفى', 'الوفاة', 'امتى رحل')) {
      return { text: `${a.ar}: سنواته المسجلة في الأرشيف ${a.y || 'غير محددة'}.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` } };
    }
    if (has(nq, 'تعليق صوتي', 'صوت', 'اسمع', 'سمعني', 'راوي', 'ناراشن')) {
      const nar = narrationAudio[a.id];
      return { text: nar ? `عندنا تعليق صوتي لسيرة ${a.ar}، تسمعه من بطاقته.` : `مفيش تعليق صوتي لـ${a.ar} لحد الآن.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` }, narration: nar ? { id: a.id, title: `سيرة ${a.ar}`, url: nar.u } : null };
    }
    if (has(nq, 'مصادر', 'مصدر', 'دليل')) {
      const srcs = a.sources || [];
      return { text: `${a.ar}: ${ar(srcs.length)} مصدرًا موثقًا في الأرشيف${srcs.length ? `، منها ${srcs.slice(0, 2).map(s => s.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]).join(' و')}` : ''}. القائمة كاملة في صفحة المصادر.`, chip: { label: 'صفحة المصادر', href: '/sources' } };
    }
    const wantsPhoto = has(nq, 'صورة', 'صوره', 'صور', 'شكل', 'وريني', 'ورني', 'photo', 'image');
    if (wantsPhoto) {
      const img = getImage ? getImage('artist:' + a.id) : null;
      return img
        ? { text: `${a.ar}${a.y ? ` (${a.y})` : ''}`, image: { src: img.u, alt: img.alt || `صورة ${a.ar}`, caption: a.ar } }
        : { text: `مفيش صورة لـ${a.ar} في الأرشيف لحد الآن.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` } };
    }
    /* السيرة */
    const bio = (Array.isArray(a.bio) ? a.bio : [a.bio]).filter(Boolean);
    const first = bio[0] || a.t || '';
    const more = bio.length > 1 ? ` و${ar(bio.length - 1)} فقرة أخرى في بطاقته` : '';
    const bioImg = getImage ? getImage('artist:' + a.id) : null;
    return { text: `${a.ar}${a.y ? ` (${a.y})` : ''}: ${first}${more}.`, chip: { label: `بطاقة ${a.ar}`, href: `/artist/${a.id}` }, image: bioImg ? { src: bioImg.u, alt: bioImg.alt || `صورة ${a.ar}`, caption: a.ar } : null };
  }

  /* مدينة الميلاد */
  const placeHit = (nq.match(/(?:اتولد|مولود|الميلاد|من)\s+(?:في\s+)?(.{3,})/) || [])[1];
  if (placeHit) {
    const city = norm(placeHit).split(' ')[0];
    const inCity = A.filter(a => a.birthPlace && norm(a.birthPlace).includes(city)).slice(0, 6);
    if (inCity.length) return { text: `اتولدوا في ${placeHit.trim()}: ${fmtList(inCity.map(a => a.ar), 6)}.` };
  }

  /* عمل: فيلم أو أغنية */
  const byTitle = [...FILMS.map(f => ({ ...f, _k: 'film' })), ...SONGS.map(s => ({ ...s, _k: 'song' }))]
    .find(w => { const t = norm(w.title || w.ar || ''); return t.length >= 3 && (nq.includes(t) || t.includes(nq)); });
  if (byTitle) {
    const who = (byTitle.people || []).map(p => AM[p.id]?.ar).filter(Boolean);
    return { text: `${byTitle._k === 'film' ? 'فيلم' : 'أغنية'} «${byTitle.title || byTitle.ar}»${byTitle.year ? ` سنة ${ar(byTitle.year)}` : ''}${who.length ? `، ومن أبطاله ${fmtList(who, 5)}` : ''}.` };
  }

  /* بحث نصي في كل النصوص */
  const hit = searchAll(q);
  if (hit.artists.length) {
    return { text: `لقيت ${ar(hit.artists.length)} اسمًا قريبًا من سؤالك: ${fmtList(hit.artists.slice(0, 6).map(a => a.ar))}. قول لي الاسم اللي تقصده وأنا أحكي لك عنه.` };
  }
  if (hit.works.length) {
    return { text: `لقيت ${ar(hit.works.length)} عملًا: ${fmtList(hit.works.slice(0, 6).map(w => `${w.title}${w.year ? ` (${ar(w.year)})` : ''}`))}.` };
  }

  /* بحث نصي مباشر في السير */
  const words = nq.split(' ').filter(w => w.length >= 4);
  if (words.length) {
    const found = A.filter(a => { const t = norm(textOf(a)); return words.every(w => t.includes(w)); }).slice(0, 3);
    if (found.length) {
      return { text: `الكلام ده ورد في سيرة ${fmtList(found.map(a => a.ar), 3)}.`, chip: { label: `بطاقة ${found[0].ar}`, href: `/artist/${found[0].id}` } };
    }
  }
  return { text: 'مش لاقي ده في الأرشيف. جرّب اسم فنان أو عنوان عمل، مثل «عباس البليدي» أو «الأطلال».' };
}


/* حزمة الوقائع اللي تتبعت للموديل: كلها من الأرشيف نفسه. */
function archiveFor(q, ctx) {
  const id = findArtist(q) || ctx.artist;
  const out = { artists: [], works: [], note: '' };
  const pushArtist = a => {
    if (!a || out.artists.find(x => x.id === a.id)) return;
    out.artists.push({
      id: a.id, الاسم: a.ar, english: a.en || '', السنوات: a.y || '',
      مكان_الميلاد: a.birthPlace || '', مكان_الوفاة: a.deathPlace || '',
      نبذة: a.t || '', سيرة: (Array.isArray(a.bio) ? a.bio.join(' ') : (a.bio || '')).slice(0, 1200),
      أفلام: (a.w || []).filter(k => k.startsWith('f:')).map(k => FM[k.slice(2)]).filter(Boolean).map(f => `${f.title || f.ar}${f.year ? ` (${ar(f.year)})` : ''}`),
      أغاني: (a.w || []).filter(k => k.startsWith('s:')).map(k => SM[k.slice(2)]).filter(Boolean).map(x => x.title || x.ar),
      عدد_المصادر: (a.sources || []).length,
      له_صورة: true,
    });
  };
  if (id) pushArtist(AM[id]);
  const hits = searchAll(q);
  (hits.artists || []).slice(0, 3).forEach(pushArtist);
  (hits.works || []).slice(0, 5).forEach(w => out.works.push({ العمل: w.title, السنة: w.year || '', النوع: w.kind || '', المشاركون: (w.people || []).map(p => AM[p.id]?.ar).filter(Boolean).slice(0, 8) }));
  if (!out.artists.length && !out.works.length) out.note = 'لا يوجد في الأرشيف سجل مطابق لهذا السؤال.';
  return out;
}

const SUGGESTIONS = [
  'حكاية عباس البليدي في سطرين',
  'إيه أفلامه في الخمسينيات؟',
  'أشهر أغنية له، وأسمعها',
];

function useChat(getImage) {
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const ctx = useRef({ artist: null });
  const timer = useRef(null);
  useEffect(() => () => clearInterval(timer.current), []);

  const stop = () => {
    clearInterval(timer.current); timer.current = null;
    setStreaming(false);
    setMsgs(m => m.map(x => (x.typing ? { ...x, typing: false } : x)));
  };

  const ask = async text => {
    const q = String(text || '').trim();
    if (!q || streaming) return;
    const local = answerFor(q, ctx.current, getImage);
    let answer = local;
    const botId = 'b' + Date.now();
    setMsgs(m => [...m, { id: 'u' + Date.now(), who: 'me', text: q },
      { id: botId, who: 'bot', text: '', chip: local.chip, narration: local.narration, image: local.image, typing: true }]);
    setInput('');
    setStreaming(true);
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 30000);
      const r = await fetch('/api/chat', {
        method: 'POST', headers: { 'content-type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({ q, archive: archiveFor(q, ctx.current), history: msgs.slice(-4).map(m => ({ role: m.who === 'me' ? 'user' : 'bot', text: m.text })) }),
      });
      clearTimeout(t);
      if (r.ok) {
        const d = await r.json();
        if (d && d.text) {
          const outside = /مش من الأرشيف|ليس من الأرشيف/.test(d.text);
          answer = { ...local, text: d.text, chip: outside ? null : local.chip, image: local.image };
        }
      }
    } catch (e) { /* المفتاح ناقص أو الشبكة وقعت: نكمّل بالرد المحلي */ }
    let i = 0;
    timer.current = setInterval(() => {
      i = Math.min(answer.text.length, i + 2);
      const part = answer.text.slice(0, i);
      setMsgs(m => m.map(x => (x.id === botId ? { ...x, text: part } : x)));
      if (i >= answer.text.length) {
        clearInterval(timer.current); timer.current = null;
        setStreaming(false);
        setMsgs(m => m.map(x => (x.id === botId ? { ...x, typing: false } : x)));
      }
    }, 18);
  };

  return { msgs, input, setInput, streaming, ask, stop };
}

function Message({ m }) {
  return (
    <div className={`hk-row ${m.who}`}>
      {m.who === 'bot' && <span className="hk-av"><img src="/hakawati-mark.png" alt="" /></span>}
      <div className="hk-bubble">
        {m.who === 'bot' && <div className="hk-who">{BOT_NAME}<span>· من الأرشيف</span></div>}
        {m.text}
        {m.typing && <span className="hk-caret">▌</span>}
        {!m.typing && m.image && (
          <figure className="hk-fig">
            <img src={m.image.src} alt={m.image.alt} loading="lazy" width="800" height="1000" />
            <figcaption>{m.image.caption}</figcaption>
          </figure>
        )}
        {!m.typing && m.chip && (
          <div className="hk-chip"><span>◆</span><a href={`#${m.chip.href}`}>{m.chip.label}</a></div>
        )}
        {!m.typing && m.narration && (
          <div className="hk-player">
            <button onClick={() => { const el = new Audio(m.narration.url); el.play().catch(() => {}); }} aria-label={`تشغيل ${m.narration.title}`}>▶</button>
            <span>{m.narration.title} · تعليق صوتي</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Composer({ input, setInput, onSend, streaming, onStop }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (!el) return; el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 160) + 'px'; }, [input]);
  const key = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSend(input); } };
  return (
    <div className="hk-composer">
      <textarea ref={ref} className="hk-input" rows={1} value={input} onChange={e => setInput(e.target.value)} onKeyDown={key}
        placeholder="اسأل عن فنان أو فيلم أو أغنية…" aria-label="سؤالك" />
      {streaming
        ? <button className="hk-stop" onClick={onStop} aria-label="إيقاف">■</button>
        : <button className="hk-send" onClick={() => onSend(input)} aria-label="إرسال">↑</button>}
    </div>
  );
}

export default function Hakawati() {
  return (
    <button className="hk-launch" onClick={() => navigate('/hakawati')} aria-label={`افتح صفحة ${BOT_NAME}`}>
      <img src="/hakawati-mark.png" alt="" />
    </button>
  );
}

export function HakawatiPage({ getImage }) {
  const { msgs, input, setInput, streaming, ask, stop } = useChat(getImage);
  const endRef = useRef(null);
  const autoRef = useRef(true);
  useEffect(() => { if (autoRef.current && endRef.current) endRef.current.scrollIntoView({ block: 'end', behavior: 'smooth' }); }, [msgs, streaming]);
  const onScroll = e => {
    const el = e.currentTarget;
    autoRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  };
  return (
    <section className="view hk-page">
      <header className="head">
        <p className="kicker">مساعد الأرشيف</p>
        <h1>حكواتي</h1>
        <p className="lede">اسأل عن أي فنان أو فيلم أو أغنية في أرشيف سينماتيك، وأنا أحكي لك من السجل.</p>
      </header>
      <div className="hk-thread" onScroll={onScroll}>
        {msgs.length === 0 ? (
          <div className="hk-empty">
            <span className="hk-big"><img src="/hakawati-mark.png" alt="" /></span>
            <h3>أهلًا، أنا {BOT_NAME}.</h3>
            <p>أحكي لك من أرشيف سينماتيك: فنان، فيلم، أغنية، أو حكاية من الزمن الجميل. اسأل وأنا أروي.</p>
            {SUGGESTIONS.map(s => <button key={s} className="hk-sug" onClick={() => ask(s)}>{s}<i>↖</i></button>)}
          </div>
        ) : (
          <>
            {msgs.map(m => <Message key={m.id} m={m} />)}
            {streaming && <div className="hk-row bot"><span className="hk-av"><img src="/hakawati-mark.png" alt="" /></span><div className="hk-bubble"><span className="hk-dots"><i /><i /><i /></span></div></div>}
            <div ref={endRef} />
          </>
        )}
      </div>
      <Composer input={input} setInput={setInput} onSend={ask} streaming={streaming} onStop={stop} />
      <p className="hk-note">الأجوبة من أرشيف سينماتيك · {ar(stats.artists)} فنان · {ar(stats.songs)} تسجيل</p>
    </section>
  );
}

/* build trigger: تفعيل مفتاح Gemini في بيئة المعاينة */
