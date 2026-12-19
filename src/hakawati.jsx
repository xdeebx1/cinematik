import React, { useEffect, useMemo, useRef, useState } from 'react';
import { A, F as FILMS, S as SONGS, P as PLAYS } from './data';
import { worksOf, searchAll, stats, birthYear } from './relations';
import { narrationAudio } from './audio';
import { navigate } from './router';
import './hakawati.css';

/* اسم البوت في مكان واحد: تغييره هنا يكفي. */
export const BOT_NAME = 'حكواتي';
export const BOT_SUB = 'مساعد أرشيف سينماتيك';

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
  useEffect(() => () => { if (timer.current && timer.current.abort) { try { timer.current.abort(); } catch (e) {} } }, []);

  const stop = () => {
    if (timer.current && timer.current.abort) { try { timer.current.abort(); } catch (e) {} }
    timer.current = null;
    setStreaming(false);
    setMsgs(m => m.map(x => (x.typing ? { ...x, typing: false } : x)));
  };

  const ask = async text => {
    const q = String(text || '').trim();
    if (!q || streaming) return;
    const botId = 'b' + Date.now();
    setMsgs(m => [...m, { id: 'u' + Date.now(), who: 'me', text: q }, { id: botId, who: 'bot', text: '', typing: true }]);
    setInput('');
    setStreaming(true);
    const ac = new AbortController();
    timer.current = { abort: () => ac.abort() };
    const guard = setTimeout(() => ac.abort(), 40000);
    try {
      const r = await fetch('/api/chat', {
        method: 'POST', headers: { 'content-type': 'application/json' }, signal: ac.signal,
        body: JSON.stringify({ q, history: msgs.slice(-6).map(m => ({ role: m.who === 'me' ? 'user' : 'bot', text: m.text })) }),
      });
      if (!r.ok || !r.body) throw new Error('bad');
      const ctype = r.headers.get('content-type') || '';
      if (ctype.includes('application/json')) {
        const j = await r.json();
        const t = String(j.text || j.error || '').trim();
        if (!t) throw new Error('empty');
        setMsgs(m => m.map(x => (x.id === botId ? { ...x, text: t, typing: false } : x)));
        setStreaming(false); timer.current = null;
        return;
      }
      const from = r.headers.get('x-hk-from');
      const name = r.headers.get('x-hk-name');
      const href = r.headers.get('x-hk-href');
      const img = r.headers.get('x-hk-img');
      const linksRaw = r.headers.get('x-hk-links');
      let links = null;
      if (linksRaw) { try { links = JSON.parse(decodeURIComponent(linksRaw)); } catch { links = null; } }
      setMsgs(m => m.map(x => (x.id === botId ? {
        ...x,
        chip: from === 'archive' && name && href ? { label: `بطاقة ${decodeURIComponent(name)}`, href: decodeURIComponent(href) } : null,
        image: from === 'archive' && img && name ? { src: decodeURIComponent(img), alt: `صورة ${decodeURIComponent(name)}`, caption: decodeURIComponent(name) } : null,
        links: Array.isArray(links) && links.length ? links : null,
      } : x)));
      const reader = r.body.getReader();
      const dec = new TextDecoder();
      let acc = '';
      let got = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!got) { got = true; clearTimeout(guard); }
        acc += dec.decode(value, { stream: true });
        setMsgs(m => m.map(x => (x.id === botId ? { ...x, text: acc } : x)));
      }
      clearTimeout(guard);
      if (!acc.trim()) throw new Error('empty');
      setMsgs(m => m.map(x => (x.id === botId ? { ...x, typing: false } : x)));
    } catch (e) {
      clearTimeout(guard);
      setMsgs(m => m.map(x => (x.id === botId ? { ...x, text: 'معلش، مش قادر أجيب الرد دلوقتي. جرّب تاني.', typing: false, chip: null, image: null } : x)));
    } finally {
      timer.current = null;
      setStreaming(false);
    }
  };

  return { msgs, input, setInput, streaming, ask, stop };
}

function linkImage(href, getImage) {
  const m = String(href || '').match(/^\/(artist|song|film|play)\/([^#?]+)/);
  if (!m || !getImage) return null;
  const img = getImage(`${m[1] === 'artist' ? 'artist' : m[1]}:${m[2]}`);
  if (!img || !img.u) return null;
  return { src: img.u, alt: img.alt || '' };
}

function Message({ m, getImage }) {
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
        {!m.typing && m.links && (() => {
          const first = m.links[0];
          const img = (first && first.img ? { src: first.img, alt: first.cap || '' } : null) || linkImage(first && first.href, getImage);
          const showImg = img && !(m.image && m.image.src === img.src);
          const label = (first && first.cap) || String(first && first.label || '').replace(/^(بروفايل|أعمال|أغنية|فيلم)\s+/u, '');
          return (
            <>
              {showImg && (
                <figure className="hk-fig hk-fig-link">
                  <img src={img.src} alt={img.alt || label} loading="lazy" width="800" height="1000" />
                  <figcaption>{label}</figcaption>
                </figure>
              )}
              <div className="hk-links">
                {m.links.map(l => <a key={l.href} href={`#${l.href}`}>{l.label}</a>)}
              </div>
            </>
          );
        })()}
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
  const ref = useRef(null);
  // على الموبايل الزر بيسيب الشاشة وهو بينزل يقرأ، عشان مايغطّيش اسم الفنان.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const el = ref.current;
      if (el) {
        if (window.innerWidth <= 520) {
          if (y > last + 6) el.classList.add('hk-launch-away');
          else if (y < last - 6) el.classList.remove('hk-launch-away');
        } else el.classList.remove('hk-launch-away');
      }
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button ref={ref} className="hk-launch" onClick={() => navigate('/hakawati')} aria-label={`افتح صفحة ${BOT_NAME}`}>
      <img src="/hakawati-mark.png" alt="" />
    </button>
  );
}

export function HakawatiPage({ getImage }) {
  const { msgs, input, setInput, streaming, ask, stop } = useChat(getImage);
  const pageRef = useRef(null);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('hk-lock');
    const set = () => {
      const bar = document.querySelector('.bar');
      const h = bar ? bar.getBoundingClientRect().height : 64;
      if (pageRef.current) pageRef.current.style.setProperty('--hk-bar', `${Math.round(h)}px`);
    };
    set();
    window.addEventListener('resize', set);
    return () => { root.classList.remove('hk-lock'); window.removeEventListener('resize', set); };
  }, []);
  const endRef = useRef(null);
  const autoRef = useRef(true);
  useEffect(() => { if (autoRef.current && endRef.current) endRef.current.scrollIntoView({ block: 'end', behavior: 'smooth' }); }, [msgs, streaming]);
  const onScroll = e => {
    const el = e.currentTarget;
    autoRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  };
  return (
    <section className="view hk-page" ref={pageRef}>
      <header className="head hk-head-compact">
        <h1>حكواتي</h1>
        <p className="kicker">مساعد الأرشيف · اسأل عن أي فنان أو فيلم أو أغنية</p>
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
            {msgs.map(m => <Message key={m.id} m={m} getImage={getImage} />)}
            {streaming && <div className="hk-row bot"><span className="hk-av"><img src="/hakawati-mark.png" alt="" /></span><div className="hk-bubble"><span className="hk-dots"><i /><i /><i /></span></div></div>}
            <div ref={endRef} />
          </>
        )}
      </div>
      <Composer input={input} setInput={setInput} onSend={ask} streaming={streaming} onStop={stop} />
    </section>
  );
}

/* build trigger: تفعيل مفتاح Gemini في بيئة المعاينة */
