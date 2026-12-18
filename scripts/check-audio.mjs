// يفشل البناء لو البيان والملفات ما اتفقوش، أو لو صفحة فنان/أغنية بتطلب ملف مش موجود.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const manifestPath = path.join(ROOT, 'public', 'audio-manifest.json');
const errors = [];
if (!fs.existsSync(manifestPath)) {
  console.error('check-audio: public/audio-manifest.json مفقود — شغّل audio-manifest أولًا');
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(n => n.endsWith('.mp3')).map(n => n.slice(0, -4));
}
for (const kind of ['narration', 'songs']) {
  const onDisk = new Set(listFiles(path.join(ROOT, 'public', 'audio', kind)));
  const inManifest = new Set(Object.keys(manifest[kind] || {}));
  for (const id of inManifest) if (!onDisk.has(id)) errors.push(`${kind}: البيان يذكر ${id} والملف مش موجود`);
  for (const id of onDisk) if (!inManifest.has(id)) errors.push(`${kind}: الملف ${id} موجود ومش في البيان`);
  for (const [id, v] of Object.entries(manifest[kind] || {})) {
    const p = path.join(ROOT, 'public', v.file.replace(/^\//, ''));
    if (!fs.existsSync(p)) errors.push(`${kind}: مسار البيان مش موجود ${v.file}`);
  }
}
// كل تعليق مطلوب في الكود لازم يكون له ملف
const audioSrc = fs.readFileSync(path.join(ROOT, 'src', 'audio.js'), 'utf8');
const idsBlock = (audioSrc.match(/narrationIds\s*=\s*\[([\s\S]*?)\]/) || [])[1] || '';
const wanted = [...new Set(idsBlock.match(/[a-z0-9]+/g) || [])];
for (const id of wanted) if (!manifest.narration[id]) errors.push(`narration: ${id} مطلوب في audio.js ومفيش ملف`);
if (errors.length) {
  console.error('check-audio: فشل\n' + errors.slice(0, 40).join('\n') + `\n(${errors.length} مشكلة)`);
  process.exit(1);
}
console.log(`check-audio: تمام — ${manifest.counts.narration} تعليق و${manifest.counts.songs} أغنية`);
