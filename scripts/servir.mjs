// Sirve dist/ como lo haría Cloudflare: aplica dist/_headers y dist/_redirects,
// URLs con barra final y 404.html. Sirve para probar la CSP y las cabeceras antes de publicar.
// Uso: npm run build && npm run preview   (puerto 4322 o PORT)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const port = Number(process.env.PORT) || 4322;
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.mp4': 'video/mp4',
  '.webm': 'video/webm', '.pdf': 'application/pdf',
};

async function leerReglas() {
  const reglas = [];
  let actual = null;
  for (const linea of (await readFile(join(root, '_headers'), 'utf8')).split(/\r?\n/)) {
    if (!linea.trim() || linea.trim().startsWith('#')) continue;
    if (!/^\s/.test(linea)) { actual = { ruta: linea.trim(), cabeceras: {} }; reglas.push(actual); continue; }
    const i = linea.indexOf(':');
    actual.cabeceras[linea.slice(0, i).trim()] = linea.slice(i + 1).trim();
  }
  const redirs = (await readFile(join(root, '_redirects'), 'utf8')).split(/\r?\n/).filter(Boolean)
    .map(l => l.trim().split(/\s+/)).map(([de, a, c]) => ({ de, a, c: Number(c) || 301 }));
  return { reglas, redirs };
}
const coincide = (patron, ruta) => patron.endsWith('*') ? ruta.startsWith(patron.slice(0, -1)) : patron === ruta;

const { reglas, redirs } = await leerReglas();
const cabecerasPara = ruta => Object.assign({}, ...reglas.filter(r => coincide(r.ruta, ruta)).map(r => r.cabeceras));

async function archivo(ruta) {
  const p = normalize(join(root, decodeURIComponent(ruta)));
  if (!p.startsWith(root.replace(/[\\/]$/, '') + sep) && p !== root) return null; // sin salir de dist
  try {
    const s = await stat(p);
    if (s.isFile()) return p;
    if (s.isDirectory()) { const idx = join(p, 'index.html'); await stat(idx); return idx; }
  } catch { /* no existe */ }
  return null;
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${port}`);
    const ruta = url.pathname;
    const r = redirs.find(x => x.de === ruta);
    if (r) { res.writeHead(r.c, { ...cabecerasPara(ruta), Location: r.a }); return res.end(); }
    // Directorio sin barra final → con barra (trailingSlash: 'always')
    if (!extname(ruta) && !ruta.endsWith('/') && await archivo(ruta + '/')) {
      res.writeHead(301, { ...cabecerasPara(ruta), Location: ruta + '/' + url.search }); return res.end();
    }
    const p = await archivo(ruta);
    if (!p) {
      res.writeHead(404, { ...cabecerasPara(ruta), 'Content-Type': TIPOS['.html'] });
      return res.end(await readFile(join(root, '404.html')));
    }
    const tipo = TIPOS[extname(p)] ?? 'application/octet-stream';
    let cuerpo = await readFile(p);
    const extra = {};
    // Rangos de bytes, como Netlify y Cloudflare: Safari los exige para reproducir video.
    const rango = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
    if (rango && tipo.startsWith('video/')) {
      const total = cuerpo.length;
      const ini = rango[1] ? Number(rango[1]) : Math.max(0, total - Number(rango[2]));
      const fin = rango[1] && rango[2] ? Math.min(Number(rango[2]), total - 1) : total - 1;
      if (ini > fin || ini >= total) { res.writeHead(416, { 'Content-Range': `bytes */${total}` }); return res.end(); }
      res.writeHead(206, { ...cabecerasPara(ruta), 'Content-Type': tipo, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${ini}-${fin}/${total}`, 'Content-Length': fin - ini + 1 });
      return res.end(req.method === 'HEAD' ? undefined : cuerpo.subarray(ini, fin + 1));
    }
    if (tipo.startsWith('video/')) extra['Accept-Ranges'] = 'bytes';
    // Comprime texto como lo hacen Netlify y Cloudflare, para medir el rendimiento real.
    if (/text|javascript|json|xml|svg|manifest/.test(tipo) && /gzip/.test(req.headers['accept-encoding'] ?? '')) {
      cuerpo = gzipSync(cuerpo);
      Object.assign(extra, { 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' });
    }
    res.writeHead(200, { ...cabecerasPara(ruta), 'Content-Type': tipo, ...extra });
    res.end(req.method === 'HEAD' ? undefined : cuerpo);
  } catch (e) {
    res.writeHead(500); res.end('Error');
    console.error(e);
  }
}).listen(port, () => console.log(`Sitio compilado en http://localhost:${port}`));
