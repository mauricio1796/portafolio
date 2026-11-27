// Pruebas del sitio compilado (dist/). Uso: npm run build && npm test
// Adaptado de las pruebas del sitio de FinancyAI: SEO, idiomas, seguridad, accesibilidad básica, enlaces,
// medios y una revisión de que no se publique información interna.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { CSP_META, CABECERAS } from '../seguridad.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(RAIZ, 'dist');
const SITE = (process.env.SITE_URL ?? 'https://mauriciomosquera.com').replace(/\/$/, '');
const fallos = [];
const avisos = [];
let pruebas = 0;
const check = (ok, msg) => { pruebas++; if (!ok) fallos.push(msg); };

async function* recorrer(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* recorrer(p); else yield p;
  }
}
const existe = async p => { try { await stat(p); return true; } catch { return false; } };
const rutaDe = archivo => '/' + relative(DIST, archivo).split(sep).join('/').replace(/index\.html$/, '').replace(/^404\.html$/, '404');
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const existeEnDist = async ruta => {
  const limpia = decodeURIComponent(ruta.split('#')[0].split('?')[0]);
  return (await existe(join(DIST, limpia))) && (!limpia.endsWith('/') || await existe(join(DIST, limpia, 'index.html')));
};

const paginas = new Map();
for await (const f of recorrer(DIST)) if (f.endsWith('.html')) paginas.set(rutaDe(f), await readFile(f, 'utf8'));
const ids = new Map([...paginas].map(([r, html]) => [r, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))]));

// Pares de idioma: cada página debe enlazar a su equivalente y la equivalente debe existir.
for (const [ruta, html] of paginas) {
  const en = `[${ruta}]`;
  const especial = ruta === '/404' || ruta === '/';
  const lang = ruta.startsWith('/en/') ? 'en' : 'es-CO';
  check(html.includes(`<html lang="${lang}"`), `${en} falta lang="${lang}"`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  check(h1 === 1, `${en} debe tener exactamente un <h1> (tiene ${h1})`);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  check(title.length >= 10 && title.length <= 70, `${en} <title> de ${title.length} caracteres: «${title}»`);
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  check(desc.length >= 50 && desc.length <= 170, `${en} meta description de ${desc.length} caracteres`);
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!especial) check(canonical === SITE + ruta, `${en} canonical «${canonical}» ≠ «${SITE + ruta}»`);
  for (const p of ['og:title', 'og:description', 'og:image', 'og:url', 'og:locale']) check(html.includes(`property="${p}"`), `${en} falta ${p}`);
  check(html.includes('name="twitter:card"'), `${en} falta twitter:card`);
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
  check(especial ? robots.startsWith('noindex') : robots.startsWith('index'), `${en} robots inesperado: ${robots}`);

  // hreflang: es-CO, en y x-default, todos hacia páginas que existen y recíprocos.
  const alternas = Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], m[2]]));
  for (const h of ['es-CO', 'en', 'x-default']) {
    check(alternas[h], `${en} falta hreflang ${h}`);
    if (alternas[h]) {
      const destino = alternas[h].replace(SITE, '');
      check(paginas.has(destino), `${en} hreflang ${h} apunta a una página que no existe: ${destino}`);
      if (!especial && paginas.has(destino) && h !== 'x-default') {
        const vuelta = paginas.get(destino).match(new RegExp(`hreflang="${lang}" href="([^"]+)"`))?.[1];
        check(vuelta === SITE + ruta, `${en} hreflang ${h} no es recíproco (${destino} → ${vuelta})`);
      }
    }
  }

  // Seguridad: nada incrustado que la CSP tenga que permitir.
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const a = m[1];
    if (/type="application\/ld\+json"/.test(a)) {
      try { JSON.parse(m[2]); pruebas++; } catch { fallos.push(`${en} JSON-LD inválido`); }
    } else check(/\ssrc="\/_astro\/[^"]+\.js"/.test(a) && !m[2].trim(), `${en} script incrustado o de terceros: <script${a}>`);
  }
  check(!/<style[\s>]/.test(html), `${en} tiene <style> incrustado`);
  check(!/\sstyle="/.test(html), `${en} tiene atributos style=`);
  check(!/\son[a-z]+="/i.test(html), `${en} tiene manejadores de eventos en línea (onclick=…)`);
  const meta = decode(html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/)?.[1] ?? '');
  check(meta === CSP_META, `${en} el <meta> CSP no coincide con seguridad.mjs`);
  check(!/(src|href)="http:\/\//.test(html), `${en} recurso por http:// (inseguro)`);
  for (const m of html.matchAll(/<(?:script|link|img|source|video)\b[^>]*(?:src|srcset|poster)="(https?:\/\/[^"]+)"/g)) {
    if (!m[1].startsWith(SITE)) fallos.push(`${en} carga un recurso externo: ${m[1]}`);
  }

  // Accesibilidad básica.
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    check(/\salt="[^"]+"/.test(m[0]), `${en} <img> sin alt: ${m[0].slice(0, 90)}`);
    check(/\swidth="\d+"/.test(m[0]) && /\sheight="\d+"/.test(m[0]), `${en} <img> sin width/height (CLS): ${m[0].slice(0, 90)}`);
  }
  for (const m of html.matchAll(/<video\b[^>]*>/g)) check(!/\sautoplay[\s>=]/.test(m[0]), `${en} <video> con autoplay (debe controlarlo el script)`);
  const figurasVideo = [...html.matchAll(/<figure class="(?:clip|demo)[^"]*"[^>]*>([\s\S]*?)<\/figure>/g)];
  check(figurasVideo.length === (html.match(/<video\b/g) ?? []).length, `${en} hay videos fuera de su <figure>`);
  for (const f of figurasVideo) check(/<figcaption[^>]*>[^<]{10,}<\/figcaption>/.test(f[1]), `${en} video sin descripción en <figcaption>`);
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) check(/rel="[^"]*noopener/.test(m[0]), `${en} enlace _blank sin noopener`);
  for (const m of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
    const texto = m[2].replace(/<[^>]+>/g, '').trim();
    check(texto || /aria-label="[^"]+"/.test(m[1]), `${en} botón sin nombre accesible`);
  }
  const vistos = new Map();
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) vistos.set(m[1], (vistos.get(m[1]) ?? 0) + 1);
  for (const [id, n] of vistos) check(n === 1, `${en} id repetido: ${id} (${n} veces)`);

  // Enlaces internos, anclas y medios.
  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const href = decode(m[1]);
    if (/^(mailto:|tel:|https?:)/.test(href)) continue;
    const [p, frag] = href.split('#');
    const destino = p === '' ? ruta : p;
    if (!destino.startsWith('/')) { fallos.push(`${en} enlace relativo: ${href}`); continue; }
    const ok = paginas.has(destino) || await existeEnDist(destino);
    check(ok, `${en} enlace roto: ${href}`);
    if (ok && frag && paginas.has(destino)) check(ids.get(destino).has(frag), `${en} ancla inexistente: ${href}`);
  }
  for (const m of html.matchAll(/<(?:source|video)\b[^>]*\s(?:src|poster)="(\/[^"]+)"/g)) {
    check(await existeEnDist(m[1]), `${en} medio inexistente: ${m[1]}`);
  }

  // Estilo de escritura: sin rayas largas (em dash) en el texto visible.
  const texto = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  check(!texto.includes('—'), `${en} el texto contiene una raya larga (—)`);
}

// SEO: títulos y descripciones únicos, datos estructurados completos y migas de pan.
const vistosTitulo = new Map();
const vistosDesc = new Map();
for (const [ruta, html] of paginas) {
  if (ruta === '/404' || ruta === '/') continue;
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  check(!vistosTitulo.has(title), `[${ruta}] título repetido con ${vistosTitulo.get(title)}: «${title}»`);
  check(!vistosDesc.has(desc), `[${ruta}] meta description repetida con ${vistosDesc.get(desc)}`);
  vistosTitulo.set(title, ruta);
  vistosDesc.set(desc, ruta);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  let grafo = [];
  try { grafo = JSON.parse(ld ?? '{}')['@graph'] ?? []; } catch { /* ya se reporta arriba */ }
  const tipos = grafo.map(n => n['@type']);
  check(tipos.includes('Person') && tipos.includes('WebSite'), `[${ruta}] JSON-LD sin Person o WebSite`);
  const pagina = grafo.find(n => typeof n['@id'] === 'string' && n['@id'].endsWith('#pagina'));
  check(pagina && pagina.url === SITE + ruta, `[${ruta}] JSON-LD sin nodo de página o con URL distinta`);
  const profundidad = ruta.split('/').filter(Boolean).length;
  if (profundidad > 1) check(pagina?.breadcrumb?.itemListElement?.length === profundidad, `[${ruta}] BreadcrumbList incompleto`);
  check(/<link rel="apple-touch-icon" href="\/apple-touch-icon\.png"/.test(html) && html.includes('rel="manifest"'), `[${ruta}] faltan íconos o manifiesto`);
}
for (const f of ['llms.txt', 'site.webmanifest', 'favicon.ico', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) {
  check(await existe(join(DIST, f)), `falta ${f}`);
}
const llms = await readFile(join(DIST, 'llms.txt'), 'utf8');
for (const m of llms.matchAll(/\]\((https:\/\/[^)]+)\)/g)) {
  if (!m[1].startsWith(SITE)) continue;
  const destino = m[1].replace(SITE, '');
  check(paginas.has(destino) || await existeEnDist(destino), `llms.txt enlaza a algo que no existe: ${m[1]}`);
}

// Que no se publique información interna ni datos personales por error.
const CORREO_PUBLICO = (await readFile(join(RAIZ, 'src', 'data', 'perfil.ts'), 'utf8')).match(/correo: '([^']*)'/)?.[1] ?? '';
const PROHIBIDO = [
  [/\b(localhost|127\.0\.0\.1)\b/, 'dirección local'],
  [/supabase\.co\b/, 'dirección de base de datos'],
  [/workers\.dev\b/, 'dirección interna de servicios'],
  [/\beyJ[a-zA-Z0-9_-]{20,}/, 'token'],
  [/\bsk-[a-zA-Z0-9]{16,}/, 'credencial'],
  [/\.env\b/, 'archivo de configuración'],
  [/example\.com/, 'cuenta de demostración'],
];
for await (const f of recorrer(DIST)) {
  if (!/\.(html|js|css|xml|txt|json)$/.test(f)) continue;
  const contenido = await readFile(f, 'utf8');
  for (const [re, que] of PROHIBIDO) check(!re.test(contenido), `${relative(DIST, f)} contiene ${que}`);
  // El único correo personal permitido es el de contacto configurado en src/data/perfil.ts.
  for (const m of contenido.matchAll(/[\w.+-]+@(?:gmail|hotmail|outlook|yahoo)\.com/gi)) {
    check(m[0].toLowerCase() === CORREO_PUBLICO.toLowerCase(), `${relative(DIST, f)} contiene un correo distinto al de contacto: ${m[0]}`);
  }
}
// La hoja de vida publicada no lleva el teléfono.
if (await existe(join(DIST, 'cv'))) {
  for await (const f of recorrer(join(DIST, 'cv'))) {
    const bytes = await readFile(f, 'latin1');
    check(!/tel:\+?\d/.test(bytes), `${relative(DIST, f)} contiene un enlace de teléfono`);
  }
}

// Sitemap y robots.
const sitemap = await readFile(join(DIST, 'sitemap-0.xml'), 'utf8');
const enSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(SITE, '')));
for (const ruta of paginas.keys()) {
  if (ruta === '/404' || ruta === '/') check(!enSitemap.has(ruta === '/' ? '/' : '/404/'), `el sitemap no debe incluir ${ruta}`);
  else check(enSitemap.has(ruta), `falta en el sitemap: ${ruta}`);
}
check((sitemap.match(/<lastmod>/g) ?? []).length === enSitemap.size, 'el sitemap no tiene <lastmod> en todas las URLs');
check((sitemap.match(/hreflang="/g) ?? []).length >= enSitemap.size * 2, 'el sitemap no declara las versiones de idioma');
const robotsTxt = await readFile(join(DIST, 'robots.txt'), 'utf8');
check(robotsTxt.includes(`Sitemap: ${SITE}/sitemap-index.xml`), 'robots.txt sin Sitemap');

// Cabeceras y redirecciones.
const headers = await readFile(join(DIST, '_headers'), 'utf8');
for (const [k, v] of Object.entries(CABECERAS)) check(headers.includes(`${k}: ${v}`), `_headers sin ${k}`);
check(headers.includes("frame-ancestors 'none'"), '_headers sin frame-ancestors');
const redirects = await readFile(join(DIST, '_redirects'), 'utf8');
for (const l of redirects.trim().split('\n')) {
  const [, a] = l.split(/\s+/);
  check(paginas.has(a.split('?')[0]), `_redirects apunta a una página que no existe: ${l}`);
}

// Peso de los videos: ninguno por encima de 8 MB.
for await (const f of recorrer(join(DIST, 'video'))) {
  const { size } = await stat(f);
  check(size <= 8 * 1024 * 1024, `${relative(DIST, f)} pesa ${(size / 1048576).toFixed(1)} MB`);
  if (size > 4 * 1024 * 1024) avisos.push(`${relative(DIST, f)} pesa ${(size / 1048576).toFixed(1)} MB`);
}

// Validación HTML (html-validate).
const hv = spawnSync(process.execPath, [join(RAIZ, 'node_modules', 'html-validate', 'bin', 'html-validate.mjs'), '--formatter', 'text', 'dist/**/*.html'], { cwd: RAIZ, encoding: 'utf8' });
pruebas++;
if (hv.status !== 0) fallos.push('html-validate encontró problemas:\n' + (hv.stdout || hv.stderr).trim().split('\n').slice(0, 40).join('\n'));

console.log(`\n${paginas.size} páginas · ${pruebas} comprobaciones`);
if (avisos.length) console.log(`\nAvisos (${avisos.length}):\n- ` + [...new Set(avisos)].slice(0, 15).join('\n- '));
if (fallos.length) {
  console.log(`\n✗ ${fallos.length} fallos:\n- ` + fallos.join('\n- '));
  process.exit(1);
}
console.log('\n✓ Todo en orden.');
