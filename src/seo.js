import { A, F, S, P } from './data.js';

export const SITE = 'https://egyptiangoldenage.vercel.app';
const K = { sing: 'الغناء', act: 'التمثيل', dir: 'الإخراج', comp: 'التلحين', lyr: 'كتابة الكلمات' };
const ar = n => (n == null || String(n).trim() === '' ? '' : String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
// قيمة موجودة فعلًا: مفيش null ولا undefined ولا نص فاضي يتكتب في عنوان أو وصف.
const has = v => v != null && String(v).trim() !== '' && String(v).trim() !== 'undefined' && String(v).trim() !== 'null';
const yearBit = y => (has(y) ? ` (${ar(y)})` : '');
const AM = Object.fromEntries(A.map(x => [x.id, x]));
const FM = Object.fromEntries(F.map(x => [x.id, x]));
const PM = Object.fromEntries(P.map(x => [x.id, x]));
const SM = Object.fromEntries(S.map(x => [x.id, x]));
const LABELS = { hakawati: 'حكواتي', artists: 'الوجوه', faces: 'الوجوه', map: 'خريطة العلاقات', works: 'الأعمال', timeline: 'العصور', search: 'بحث', about: 'عن الأرشيف', sources: 'المراجع والتراخيص' };
const LIST_DESC = {
  hakawati: 'حكواتي: مساعد أرشيف سينماتيك — اسأل عن أي فنان أو فيلم أو أغنية.',
  faces: 'شبكة الوجوه: كل صورة في الأرشيف، مع إطار باسم من لا صورة له.',
  map: 'خريطة العلاقات: من اشترك في العمل مع من، في الأرشيف كله.',
  artists: 'فهرس فناني العصر الذهبي: مغنون وممثلون ومخرجون وملحّنون، كل اسم بأعماله وسنواته.',
  works: 'الأعمال: أفلام وأغانٍ ومسرحيات العصر الذهبي المصري، مرتبطة بصنّاعها.',
  timeline: 'العصور: رحلة زمنية في السينما والغناء المصري من العشرينيات إلى السبعينيات.',
  about: 'عن أرشيف سينماتيك وطريقة توثيق معلوماته ومصادره، ومالك الموقع.',
  sources: 'قائمة المراجع والتراخيص المستخدمة في سينماتيك.',
  search: 'ابحث في أرشيف سينماتيك عن فنان أو فيلم أو أغنية.'
};

export function metaFor(route, id, eraTitle) {
  let title = 'سينماتيك — أرشيف الغناء والسينما المصرية';
  let desc = 'سينماتيك أرشيف رقمي للغناء والسينما المصرية: فنانون وأفلام وأغانٍ ومسرحيات من العصر الذهبي في فهرس واحد يربط كل فنان بأعماله وسنواته. موقع المهندس أحمد ديب.';
  let path = '/', type = 'website', ld = null, img = SITE + '/og-image.png';
  const a = route === 'artist' ? AM[id] : null;
  const f = route === 'film' ? FM[id] : null;
  const p = route === 'play' ? PM[id] : null;
  const g = route === 'song' ? SM[id] : null;
  if (a) {
    title = `${a.ar} — سينماتيك`; path = `/artist/${a.id}`; type = 'profile';
    img = `${SITE}/images/share/artist-${a.id}.jpg`;
    const roles = (a.r || []).map(x => K[x]).filter(Boolean).join(' · ');
    const name = has(a.en) ? `${a.ar} (${a.en})` : a.ar;
    const head = has(roles) ? `${name} — ${roles}` : name;
    desc = `${head}${has(a.y) ? `. ${a.y}` : ''}${has(a.t) ? `. ${String(a.t).replace(/\.+$/u, '')}` : ''}.`.slice(0, 300);
    ld = { '@context': 'https://schema.org', '@type': 'Person', name: a.ar, ...(has(a.en) ? { alternateName: a.en } : {}), ...(has(a.t) ? { description: a.t } : {}), url: SITE + path, ...(has(roles) ? { jobTitle: roles } : {}), ...(a.birthPlace ? { birthPlace: a.birthPlace } : {}), ...(a.sources && a.sources.length ? { sameAs: a.sources } : {}) };
  } else if (f) {
    const yb = yearBit(f.y);
    title = `${f.ar}${yb} — سينماتيك`; path = `/film/${f.id}`; type = 'video.movie';
    desc = `فيلم «${f.ar}»${yb}${has(f.d) ? ` من إخراج ${f.d}` : ''}${has(f.c) ? `، بطولة ${f.c}` : ''}. صفحته على سينماتيك.`.slice(0, 300);
    const cast = (f.c || '').split('،').filter(Boolean).map(n => ({ '@type': 'Person', name: n }));
    ld = { '@context': 'https://schema.org', '@type': 'Movie', name: f.ar, ...(has(f.en) ? { alternateName: f.en } : {}), ...(has(f.y) ? { datePublished: String(f.y) } : {}), ...(has(f.d) ? { director: { '@type': 'Person', name: f.d } } : {}), ...(cast.length ? { actor: cast } : {}), url: SITE + path };
  } else if (p) {
    const yb = yearBit(p.y);
    title = `${p.ar}${yb} — سينماتيك`; path = `/play/${p.id}`; type = 'article';
    desc = `مسرحية «${p.ar}»${yb}${has(p.d) ? ` إخراج ${p.d}` : ''}${has(p.c) ? `، بطولة ${p.c}` : ''}. صفحتها على سينماتيك.`.slice(0, 300);
    ld = { '@context': 'https://schema.org', '@type': 'TheaterEvent', name: p.ar, ...(has(p.y) ? { startDate: String(p.y) } : {}), ...(has(p.d) ? { director: { '@type': 'Person', name: p.d } } : {}), url: SITE + path };
  } else if (g) {
    const yb = yearBit(g.y);
    title = `${g.ar}${yb} — سينماتيك`; path = `/song/${g.id}`; type = 'music.song';
    const credits = [];
    if (has(g.s)) credits.push(`غناء ${g.s}`);
    if (has(g.c)) credits.push(`ألحان ${g.c}`);
    if (has(g.l)) credits.push(`كلمات ${g.l}`);
    desc = `أغنية «${g.ar}»${yb}${credits.length ? `، ${credits.join('، ')}` : ''}. صفحتها على سينماتيك.`.slice(0, 300);
    ld = { '@context': 'https://schema.org', '@type': 'MusicRecording', name: g.ar, ...(has(g.y) ? { datePublished: String(g.y) } : {}), ...(has(g.s) ? { byArtist: { '@type': 'Person', name: g.s } } : {}), ...(has(g.c) ? { composer: { '@type': 'Person', name: g.c } } : {}), ...(has(g.l) ? { lyricist: { '@type': 'Person', name: g.l } } : {}), url: SITE + path };
  } else if (route === 'timeline' && id) {
    title = `${eraTitle || 'العصور'} — سينماتيك`; path = `/timeline/${id}`; type = 'article';
    desc = `${eraTitle || 'عصر'} من عصور السينما والغناء المصري على سينماتيك.`.slice(0, 300);
  } else if (route === 'map') {
    title = `خريطة ${AM[id]?.ar || 'العلاقات'} — سينماتيك`; path = '/faces'; type = 'article';
    desc = `خريطة العلاقات: من اشترك في العمل مع ${AM[id]?.ar || 'كل اسم'}، في أرشيف سينماتيك.`.slice(0, 300);
  } else if (LABELS[route]) {
    title = `${LABELS[route]} — سينماتيك`; path = `/${route}`; type = (route === 'artists' || route === 'works') ? 'website' : 'article';
    desc = LIST_DESC[route] || desc;
  } else if (route !== 'home') {
    title = 'غير موجود — سينماتيك'; desc = 'الصفحة غير موجودة على سينماتيك.';
  }
  return { title, desc, path, type, ld, canonical: SITE + path, image: img };
}
