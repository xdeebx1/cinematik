import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
process.env.GEMINI_API_KEY = fs.readFileSync('/tmp/key.txt', 'utf8').trim();
const handler = require('/tmp/bot/api/chat.js');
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
}).listen(4192, () => console.log('live-model on 4192'));
