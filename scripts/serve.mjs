import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { publicDir, renderSite } from './site.mjs';

const { values } = parseArgs({ options: {
  host: { type: 'string', default: '127.0.0.1' },
  port: { type: 'string', default: '4380' },
  strictPort: { type: 'boolean' }
} });
const types = { '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };
const server = createServer(async (req, res) => {
  function send(status, mime, body, headers = {}) {
    res.writeHead(status, { 'Content-Type': mime, 'X-Content-Type-Options': 'nosniff', ...headers });
    res.end(req.method === 'HEAD' ? undefined : body);
  }
  try {
    if (!['GET', 'HEAD'].includes(req.method)) return send(405, 'text/plain', 'Method not allowed');
    let route;
    try { route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { return send(400, 'text/plain', 'Invalid URL'); }
    if (/[\\:\0]/.test(route) || route.split('/').includes('..')) return send(400, 'text/plain', 'Invalid path');
    if (route.startsWith('/assets/') || route.startsWith('/styles/') || route === '/site.js') {
      const file = path.join(publicDir, route);
      const body = await readFile(file);
      const mime = types[path.extname(file)] || 'application/octet-stream';
      if (mime !== 'video/mp4') return send(200, mime, body);
      const headers = { 'Accept-Ranges': 'bytes', 'Content-Length': body.length };
      if (!req.headers.range) return send(200, mime, body, headers);
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      const [first, last] = range?.slice(1) ?? [];
      const start = first ? Number(first) : Math.max(0, body.length - Number(last));
      const end = first && last ? Math.min(Number(last), body.length - 1) : body.length - 1;
      if ((!first && !last) || start > end) {
        return send(416, mime, null, { 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes */' + body.length });
      }
      return send(206, mime, body.subarray(start, end + 1), {
        ...headers,
        'Content-Range': 'bytes ' + start + '-' + end + '/' + body.length,
        'Content-Length': end + 1 - start
      });
    }
    route = route.replace(/\/+$/, '') || '/';
    const pages = await renderSite(route);
    const html = pages.get(route);
    send(html && route !== '/404' ? 200 : 404, 'text/html; charset=utf-8',
      html ?? (await renderSite('/404')).get('/404'));
  } catch (error) {
    if (['ENOENT', 'EISDIR', 'ENOTDIR'].includes(error.code)) return send(404, 'text/plain', 'Not found');
    console.error(error);
    send(500, 'text/plain', 'Ошибка сборки страницы');
  }
});
server.listen(Number(values.port), values.host, () =>
  console.log('Detailing Depo — http://' + values.host + ':' + server.address().port));
