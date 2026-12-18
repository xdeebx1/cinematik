/* يبني فهرس الأرشيف اللي بتقرأه دالة حكواتي على السيرفر. */
import { writeFileSync, readFileSync } from 'node:fs';
import { A, F, S } from '../src/data.js';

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
const artists = A.map(a => ({
  id: a.id, ar: a.ar, en: a.en || '', al: a.aliases || [],
  t: a.t || '', bio: bio(a), y: a.y || '',
  bp: a.birthPlace || '', dp: a.deathPlace || '',
  img: IMG['artist:' + a.id]?.u || '',
  works: (a.w || []).slice(0, 24),
}));
const songs = S.map(s => ({ id: s.id, ar: s.ar || s.title || '', year: s.year || null, singer: s.s || '', composer: s.c || '', lyricist: s.l || '', people: (s.people || []).map(p => p.id).slice(0, 6) }));
const films = F.map(f => ({ id: f.id, ar: f.ar || f.title || '', year: f.year || null, director: f.d || '', people: (f.people || []).map(p => p.id).slice(0, 12) }));
const out = { builtAt: new Date().toISOString(), artists, songs, films };
writeFileSync(new URL('../public/archive-index.json', import.meta.url), JSON.stringify(out));
console.log('archive-index:', artists.length, 'artists,', songs.length, 'songs,', films.length, 'films,', artists.filter(a => a.img).length, 'with portraits');
