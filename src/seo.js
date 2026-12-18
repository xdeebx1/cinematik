import { A, F, S, P } from './data.js';

export const SITE = 'https://egyptiangoldenage.vercel.app';
const K = { sing: 'الغناء', act: 'التمثيل', dir: 'الإخراج', comp: 'التلحين', lyr: 'كتابة الكلمات' };
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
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
    desc = `${a.ar} (${a.en}) — ${a.r.map(x => K[x]).join(' · ')}. ${a.y}. ${a.t}`.slice(0, 300);
    ld = { '@context': 'https://schema.org', '@type': 'Person', name: a.ar, alternateName: a.en, description: a.t, url: SITE + path, jobTitle: a.r.map(x => K[x]).join(' · '), ...(a.birthPlace ? { birthPlace: a.birthPlace } : {}), ...(a.sources && a.sources.length ? { sameAs: a.sources } : {}) };
  } else if (f) {
    title = `${f.ar} (${ar(f.y)}) — سينماتيك`; path = `/film/${f.id}`; type = 'video.movie';
    desc = `فيلم «${f.ar}» (${ar(f.y)}) من إخراج ${f.d}، بطولة ${f.c}. صفحته على سينماتيك.`.slice(0, 300);
    ld = { '@context': 'https://schema.org', '@type': 'Movie', name: f.ar, alternateName: f.en, datePublished: String(f.y), director: { '@type': 'Person', name: f.d }, actor: (f.c || '').split('،').filter(Boolean).map(n => ({ '@type': 'Person', name: n })), url: SITE + path };
  } else if (p) {
    title = `${p.ar} (${ar(p.y)}) — سينماتيك`; path = `/play/${p.id}`; type = 'article';
    desc = `مسرحية «${p.ar}» (${ar(p.y)}) إخراج ${p.d}، بطولة ${p.c}. صفحتها على سينماتيك.`.slice(0, 300);
    ld = { '@context': 'https://schema.org', '@type': 'TheaterEvent', name: p.ar, startDate: String(p.y), director: { '@type': 'Person', name: p.d }, url: SITE + path };
  } else if (g) {
    title = `${g.ar} (${ar(g.y)}) — سينماتيك`; path = `/song/${g.id}`; type = 'music.song';
    desc = `أغنية «${g.ar}» (${ar(g.y)})، غناء ${g.s || '—'}، ألحان ${g.c || '—'}، كلمات ${g.l || '—'}. صفحتها على سينماتيك.`.slice(0, 300);
    ld = { '@context': 'https://schema.org', '@type': 'MusicRecording', name: g.ar, datePublished: String(g.y), byArtist: g.s ? { '@type': 'Person', name: g.s } : undefined, composer: g.c ? { '@type': 'Person', name: g.c } : undefined, lyricist: g.l ? { '@type': 'Person', name: g.l } : undefined, url: SITE + path };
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
