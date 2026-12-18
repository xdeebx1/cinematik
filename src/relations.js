// روابط العمل: من يعمل مع من، ومن في كل عمل، وفهرس بحث واحد.
// كل شيء مبني من السجل الحقيقي (data.js و works.js) بلا صفوف مُختلقة.
import { A, F, S, P } from './data.js';

export const nz = s => String(s || '').toLowerCase()
  .replace(/[\u064B-\u0652\u0640]/g, '')
  .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/\s+/g, ' ').trim();

export const arNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

export const A_IDS = new Set(A.map(a => a.id));
export const AM = Object.fromEntries(A.map(a => [a.id, a]));

/* ---------- فهرس الأسماء ---------- */
const aliasIndex = new Map();
export const ambiguousNames = [];
for (const a of A) {
  for (const n of [a.ar, ...(a.aliases || [])].filter(Boolean)) {
    const k = nz(n);
    if (!k) continue;
    if (aliasIndex.has(k) && aliasIndex.get(k) !== a.id) { ambiguousNames.push(n); continue; }
    aliasIndex.set(k, a.id);
  }
}
const resolve = name => aliasIndex.get(nz(name)) || null;

/* ---------- أعمال ---------- */
export const workMeta = new Map();     // key -> {title, year, href, kind, people}
export const artistWorks = new Map();  // artistId -> Map(key -> role)
export const unmatchedNames = new Map();

function bump(name) { unmatchedNames.set(name, (unmatchedNames.get(name) || 0) + 1); }

function put(key, meta, list) {
  const seen = new Set();
  const people = [];
  for (const p of list) {
    if (!p.id || seen.has(p.id)) continue;
    seen.add(p.id);
    people.push(p);
  }
  workMeta.set(key, { ...meta, people });
  for (const p of people) {
    if (!artistWorks.has(p.id)) artistWorks.set(p.id, new Map());
    artistWorks.get(p.id).set(key, p.role);
  }
}

const curatedTitles = new Set([...F, ...P, ...S].map(x => nz(x.ar)));

for (const f of F) {
  const list = [];
  if (f.d) { const id = resolve(f.d); id ? list.push({ id, role: 'إخراج' }) : bump(f.d); }
  for (const n of String(f.c || '').split('،').filter(Boolean)) { const id = resolve(n); id ? list.push({ id, role: 'تمثيل' }) : bump(n); }
  put(`f:${f.id}`, { title: f.ar, year: f.y, href: `#/film/${f.id}`, kind: 'فيلم' }, list);
}
for (const p of P) {
  const list = [];
  if (p.d) { const id = resolve(p.d); id ? list.push({ id, role: 'إخراج' }) : bump(p.d); }
  if (p.au) { const id = resolve(p.au); id ? list.push({ id, role: 'تأليف' }) : bump(p.au); }
  if (p.music) { const id = resolve(p.music); id ? list.push({ id, role: 'موسيقى' }) : bump(p.music); }
  for (const n of String(p.c || '').split('،').filter(Boolean)) { const id = resolve(n); id ? list.push({ id, role: 'تمثيل' }) : bump(n); }
  put(`p:${p.id}`, { title: p.ar, year: p.y, href: `#/play/${p.id}`, kind: 'مسرحية' }, list);
}
for (const s of S) {
  const list = [];
  if (s.s) { const id = resolve(s.s); id ? list.push({ id, role: 'غناء' }) : bump(s.s); }
  if (s.c) { const id = resolve(s.c); id ? list.push({ id, role: 'تلحين' }) : bump(s.c); }
  if (s.l) { const id = resolve(s.l); id ? list.push({ id, role: 'كلمات' }) : bump(s.l); }
  put(`s:${s.id}`, { title: s.ar, year: s.y, href: `#/song/${s.id}`, kind: 'أغنية' }, list);
}
/* سجل الأعمال (works.js) يُحمَّل عند الحاجة فقط، حتى لا يثقل أول تحميل للصفحة. */
let registryLoaded = false;
export const registryReady = () => registryLoaded;
export async function ensureRegistry() {
  if (registryLoaded) return;
  const { W } = await import('./works.js');
  for (const w of W) {
    if (curatedTitles.has(nz(w.ar))) continue;
    const list = (w.cr || []).filter(c => A_IDS.has(c[0])).map(c => ({ id: c[0], role: c[1] }));
    put(`w:${w.id}`, { title: w.ar, year: w.y, href: null, kind: w.t || 'عمل' }, list);
    registryIndex.push({ id: w.id, title: w.ar, year: w.y, kind: w.t || 'عمل', names: (w.cr || []).map(c => (AM[c[0]] || {}).ar).filter(Boolean).join(' ') });
  }
  registryLoaded = true;
  collabCache.clear();
  typesCache.clear();
  registryCount = W.length;
}

/* ---------- الاشتراك في العمل ---------- */
const collabCache = new Map();
export function collaboratorsOf(id) {
  if (collabCache.has(id)) return collabCache.get(id);
  const mine = artistWorks.get(id) || new Map();
  const counts = new Map();
  for (const key of mine.keys()) {
    const meta = workMeta.get(key);
    if (!meta) continue;
    for (const p of meta.people) {
      if (p.id === id) continue;
      counts.set(p.id, (counts.get(p.id) || 0) + 1);
    }
  }
  const out = [...counts.entries()].map(([other, count]) => ({ id: other, count })).sort((a, b) => b.count - a.count || AM[a.id].ar.localeCompare(AM[b.id].ar, 'ar'));
  collabCache.set(id, out);
  return out;
}

export const worksOf = id => [...(artistWorks.get(id) || new Map()).entries()].map(([key, role]) => ({ key, role, ...(workMeta.get(key) || {}) }));

/* ---------- سنوات العقود ---------- */
export function birthYear(a) {
  const m = String(a.y || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/\d{4}/);
  return m ? Number(m[0]) : null;
}
export const decadeOf = a => { const y = birthYear(a); return y == null ? null : Math.floor(y / 10) * 10; };

export const decadeBuckets = () => {
  const m = new Map();
  for (const a of A) { const d = decadeOf(a); m.set(d, (m.get(d) || 0) + 1); }
  return [...m.entries()].sort((x, y) => (x[0] == null ? 9999 : x[0]) - (y[0] == null ? 9999 : y[0]));
};

/* ---------- أنواع الأعمال لكل فنان ---------- */
const typesCache = new Map();
export function workTypesOf(id) {
  if (typesCache.has(id)) return typesCache.get(id);
  const t = new Set();
  for (const key of (artistWorks.get(id) || new Map()).keys()) {
    if (key[0] === 'f') t.add('film'); else if (key[0] === 'p') t.add('play'); else if (key[0] === 's') t.add('song'); else t.add('other');
  }
  typesCache.set(id, t);
  return t;
}

/* ---------- بحث واحد ---------- */
export const registryIndex = [];
let registryCount = 0;

export function searchAll(query) {
  const q = nz(query);
  if (!q) return { artists: [], works: [], registry: [], total: 0 };
  const artists = A.filter(a => nz(`${a.ar} ${a.en || ''} ${(a.aliases || []).join(' ')}`).includes(q));
  const works = [];
  for (const [key, meta] of workMeta) {
    if (key[0] === 'w') continue;
    const names = meta.people.map(p => AM[p.id]?.ar).join(' ');
    if (nz(`${meta.title} ${names}`).includes(q)) works.push({ key, ...meta });
  }
  const registry = registryIndex.filter(w => nz(`${w.title} ${w.names}`).includes(q)).slice(0, 40);
  return { artists, works, registry, total: artists.length + works.length + registry.length };
}

export const stats = {
  artists: A.length,
  withPortrait: null,
  films: F.length, songs: S.length, plays: P.length,
  get registryWorks() { return registryCount; },
  namesMapped: aliasIndex.size,
  unmatched: unmatchedNames.size,
  ambiguous: ambiguousNames.length
};
