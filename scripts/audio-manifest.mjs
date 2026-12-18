// يبني بيان الصوت من الملفات الموجودة فعليًا في public/audio.
// لا يذكر أي ملف غير موجود، ولا يعتمد على أي مصدر خارجي.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const AUDIO = path.join(ROOT, 'public', 'audio');
const OUT = path.join(ROOT, 'public', 'audio-manifest.json');
const DUR = path.join(ROOT, 'scripts', 'audio-durations.json');

const durations = fs.existsSync(DUR) ? JSON.parse(fs.readFileSync(DUR, 'utf8')) : {};

function scan(dir) {
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.mp3')) continue;
    const id = name.slice(0, -4);
    const st = fs.statSync(path.join(dir, name));
    if (st.size < 20000) continue;
    out[id] = { file: `/audio/${path.basename(dir)}/${name}`, bytes: st.size };
    const d = durations[id];
    if (d) out[id].duration = d;
  }
  return out;
}

const manifest = {
  generated: new Date().toISOString(),
  narration: scan(path.join(AUDIO, 'narration')),
  songs: scan(path.join(AUDIO, 'songs')),
};
manifest.counts = { narration: Object.keys(manifest.narration).length, songs: Object.keys(manifest.songs).length };
fs.writeFileSync(OUT, JSON.stringify(manifest, null, 0));
fs.writeFileSync(path.join(ROOT, 'src', 'audio-manifest.generated.js'),
  '// مولّد آليًا بواسطة scripts/audio-manifest.mjs — لا تعدّله يدويًا.\nexport default ' + JSON.stringify(manifest) + ';\n');
console.log(`audio-manifest: ${manifest.counts.narration} narration, ${manifest.counts.songs} songs`);
