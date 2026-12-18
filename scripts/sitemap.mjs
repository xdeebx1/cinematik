import { writeFileSync } from 'node:fs';
import { A, F, S, P } from '../src/data.js';

const SITE = 'https://egyptiangoldenage.vercel.app';
const today = new Date().toISOString().slice(0, 10);
const urls = [];
const add = (path, priority, changefreq = 'monthly') => urls.push({ loc: SITE + path, priority, changefreq });

add('/', '1.0', 'weekly');
add('/artists', '0.9', 'weekly');
add('/faces', '0.8', 'weekly');
add('/works', '0.9', 'weekly');
add('/timeline', '0.7');
add('/about', '0.4', 'yearly');
add('/sources', '0.4', 'yearly');
for (const a of A) add(`/artist/${a.id}`, '0.8');
for (const f of F) add(`/film/${f.id}`, '0.7');
for (const p of P) add(`/play/${p.id}`, '0.6');
for (const s of S) add(`/song/${s.id}`, '0.6');
for (const y of [1927, 1940, 1960]) add(`/timeline/${y}`, '0.5');

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const body = urls.map(u => `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n');
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
console.log(`sitemap: ${urls.length} urls`);
