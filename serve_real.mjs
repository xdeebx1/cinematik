import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
process.env.GEMINI_API_KEY = 'test-key';
const handler = require('/tmp/bot/api/chat.js');

const ANS = {
  'سعاد': 'سعاد حسني اتجوزت عبد الحليم حافظ في السر سنة ١٩٥٥، والحكاية فيها روايات كتير.',
  'الأطلال': 'رياض السنباطي هو اللي لحّن «الأطلال»، والكلمات لإبراهيم ناجي، وأدّتها أم كلثوم سنة ١٩٦٦.',
  'عادل': 'عادل إمام ممثل مصري، بدايته في المسرح ثم أفلامه في السبعينات. [رابط بروفايل عادل إمام]',
  'عبد الحليم': 'عبد الحليم حافظ، العندليب الأسمر، اتولد في الحلوات بالشرقية سنة ١٩٢٩.',
  'صورت': 'معلش يا سيدي. أم كلثوم هي صاحبة الصوت. { "image": "https://example.invalid/x.jpg" } تحب أجبلك صورتها؟',
};
const pick = q => Object.keys(ANS).find(k => q.includes(k));
globalThis.fetch = async function (url, opts) {
  const u = String(url);
  if (u.includes('/models?')) return new Response(JSON.stringify({ models: [{ name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] }] }), { status: 200, headers: { 'content-type': 'application/json' } });
  let q = '';
  try { q = JSON.parse(opts.body).contents[0].parts[0].text; } catch {}
  const text = ANS[pick(q) || 'الأطلال'];
  const enc = new TextEncoder();
  const body = new ReadableStream({ start(c) { c.enqueue(enc.encode('data: ' + JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }) + '\n\n')); c.close(); } });
  return new Response(body, { status: 200, headers: { 'content-type': 'text/event-stream' } });
};

const ROOT = '/tmp/bot/dist';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
http.createServer((req, res) => {
  if (req.url.startsWith('/api/chat')) {
    let raw = '';
    req.on('data', c => { raw += c; });
    req.on('end', () => {
      let body = {};
      try { body = JSON.parse(raw || '{}'); } catch {}
      const shim = {
        _code: 200,
        status(c) { this._code = c; return this; },
        json(o) { if (!res.headersSent) res.writeHead(this._code, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)); },
        setHeader(k, v) { res.setHeader(k, v); },
        write(s) { if (!res.headersSent) res.writeHead(this._code); res.write(s); },
        end(s) { if (!res.headersSent) res.writeHead(this._code); res.end(s); },
      };
      handler({ method: req.method, body }, shim);
    });
    return;
  }
  const p = decodeURIComponent(req.url.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(ROOT, p, 'index.html');
  if (!fs.existsSync(f)) f = path.join(ROOT, '404.html');
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(4191, () => console.log('real-api stub on 4191'));
