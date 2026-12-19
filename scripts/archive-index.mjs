/* يبني فهرس الأرشيف اللي بتقرأه دالة حكواتي على السيرفر. */
import { writeFileSync, readFileSync } from 'node:fs';
import { A, F, S, P } from '../src/data.js';

let IMG = {};
try {
  const src = readFileSync(new URL('../src/main.jsx', import.meta.url), 'utf8');
  const i = src.indexOf('const IMG = {');
  if (i > -1) {
    let depth = 0, j = src.indexOf('{', i);
    for (let k = j; k < src.length; k++) {
      if (src[k] === '{') depth++;
      else if (src[k] === '}') { depth--; if (!depth) { j = k; break; } }
    }
    IMG = Function('"use strict";return (' + src.slice(src.indexOf('{', i), j + 1) + ')')();
  }
} catch (e) { console.error('IMG parse failed', e.message); }

const bio = a => (Array.isArray(a.bio) ? a.bio.join(' ') : (a.bio || '')).slice(0, 900);
// كل عنوان مذكور بالحرف في السيرة الكاملة، وأبرزها (المشهور أو المؤرخ بسنة)،
// عشان حكواتي ما ينسبش لفنان عنوان مش في سيرته ولا يمنع عنوان منها.
const QUOTED = /[«"“]([^»"”]{2,90})[»"”]/gu;
const bioTitles = a => {
  const s = Array.isArray(a.bio) ? a.bio.join(' ') : (a.bio || '');
  const out = [];
  QUOTED.lastIndex = 0;
  let m;
  while ((m = QUOTED.exec(s))) { const v = m[1].trim(); if (v && !out.includes(v)) out.push(v); }
  return out;
};
const notableTitles = a => {
  const s = Array.isArray(a.bio) ? a.bio.join(' ') : (a.bio || '');
  const out = [];
  for (const m of s.matchAll(/(?:أشهر|أبرز|أهم|اشتهر|شهرة)[^«]{0,40}«([^»]{2,80})»/gu)) if (!out.includes(m[1].trim())) out.push(m[1].trim());
  for (const m of s.matchAll(/«([^»]{2,80})»\s*\((?:١٩|19)[0-9٠-٩]{2}\)/gu)) if (!out.includes(m[1].trim())) out.push(m[1].trim());
  return out;
};
const artists = A.map(a => ({
  id: a.id, ar: a.ar, en: a.en || '', al: a.aliases || [],
  t: a.t || '', bio: bio(a), y: a.y || '',
  bp: a.birthPlace || '', dp: a.deathPlace || '',
  img: IMG['artist:' + a.id]?.u || '',
  works: (a.w || []).slice(0, 24),
  qt: bioTitles(a).slice(0, 40),
  nt: notableTitles(a).slice(0, 10),
}));
const songs = S.map(s => ({ id: s.id, ar: s.ar || s.title || '', year: s.year || null, singer: s.s || '', composer: s.c || '', lyricist: s.l || '', people: (s.people || []).map(p => p.id).slice(0, 6) }));
const films = F.map(f => ({ id: f.id, ar: f.ar || f.title || '', year: f.year || null, director: f.d || '', people: (f.people || []).map(p => p.id).slice(0, 12) }));
const plays = P.map(p => ({ id: p.id, ar: p.ar || '', en: p.en || '', year: p.y || null, director: p.d || '', author: p.au || '' }));
const out = { builtAt: new Date().toISOString(), artists, songs, films, plays };
writeFileSync(new URL('../public/archive-index.json', import.meta.url), JSON.stringify(out));
console.log('archive-index:', artists.length, 'artists,', songs.length, 'songs,', films.length, 'films,', plays.length, 'plays,', artists.filter(a => a.img).length, 'with portraits');
