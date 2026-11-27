// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';
import { statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { archivoHeaders, archivoRedirects } from './seguridad.mjs';

// Dirección pública del sitio: canonical, sitemap, hreflang, Open Graph, datos estructurados,
// robots.txt y llms.txt salen de aquí. SITE_URL permite cambiarla sin tocar el código.
const SITE = (process.env.SITE_URL ?? 'https://mauriciomosquera.com').replace(/\/$/, '');

/**
 * Escribe _headers, _redirects y robots.txt en dist desde la misma fuente que usa el <meta> CSP.
 * @type {import('astro').AstroIntegration}
 */
const cabecerasDeSeguridad = {
  name: 'portafolio-seguridad',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      await writeFile(new URL('_headers', dir), archivoHeaders());
      await writeFile(new URL('_redirects', dir), archivoRedirects());
      await writeFile(new URL('robots.txt', dir), `User-agent: *\nAllow: /\nDisallow: /404/\n\nSitemap: ${SITE}/sitemap-index.xml\n`);
      logger.info(`_headers, _redirects y robots.txt escritos en ${fileURLToPath(dir)}`);
    },
  },
};

/**
 * Fecha del último cambio de un archivo fuente: la de su último commit o, si tiene cambios sin
 * guardar en git (o no hay git), la del archivo en disco. Mismo criterio que el sitio de FinancyAI.
 * @param {string} archivo ruta relativa a la carpeta del proyecto
 */
function fechaDeArchivo(archivo) {
  const cwd = fileURLToPath(new URL('.', import.meta.url));
  try {
    const git = (/** @type {string[]} */ ...a) => execFileSync('git', a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (!git('status', '--porcelain', '--', archivo)) {
      const iso = git('log', '-1', '--format=%cI', '--', archivo);
      if (iso) return new Date(iso);
    }
  } catch { /* sin git: se usa la fecha del archivo */ }
  try { return statSync(new URL(archivo, import.meta.url)).mtime; } catch { return undefined; }
}

const VISTAS = {
  proyectos: 'VistaProyectos', projects: 'VistaProyectos',
  'como-trabajo': 'VistaProceso', 'how-i-work': 'VistaProceso',
  servicios: 'VistaServicios', services: 'VistaServicios',
  'sobre-mi': 'VistaSobre', about: 'VistaSobre',
  laboratorio: 'VistaLaboratorio', lab: 'VistaLaboratorio',
  contacto: 'VistaContacto', contact: 'VistaContacto',
};

/**
 * Archivos de los que sale cada página, para el <lastmod> del sitemap.
 * @param {string} ruta ruta de la página: /es/proyectos/financyai/
 */
function fuentesDe(ruta) {
  const [lang, seccion, slug] = ruta.split('/').filter(Boolean);
  const textos = ['src/i18n/textos.ts'];
  if (!seccion) return ['src/views/VistaInicio.astro', 'src/data/proceso.ts', ...textos];
  if (slug) return [`src/content/proyectos/${lang}/${slug}.md`, 'src/views/VistaCaso.astro'];
  const vista = /** @type {Record<string, string>} */ (VISTAS)[seccion];
  const extra = ['como-trabajo', 'how-i-work', 'servicios', 'services'].includes(seccion) ? ['src/data/proceso.ts'] : [];
  return [`src/views/${vista ?? 'VistaInicio'}.astro`, ...extra, ...textos];
}

// Equivalencias de rutas entre idiomas (las mismas de src/i18n/rutas.ts), para hreflang en el sitemap.
const SEGMENTOS = { proyectos: 'projects', 'como-trabajo': 'how-i-work', servicios: 'services', 'sobre-mi': 'about', laboratorio: 'lab', contacto: 'contact' };
/** @param {string} ruta */
function alternasDeRuta(ruta) {
  const [lang, seccion, ...resto] = ruta.split('/').filter(Boolean);
  const aEn = /** @type {Record<string, string>} */ (SEGMENTOS);
  const aEs = Object.fromEntries(Object.entries(aEn).map(([a, b]) => [b, a]));
  const es = lang === 'es' ? seccion : seccion && aEs[seccion];
  const en = lang === 'en' ? seccion : seccion && aEn[seccion];
  const armar = (/** @type {string} */ l, /** @type {string | undefined} */ s) => '/' + [l, s, ...resto].filter(Boolean).join('/') + '/';
  const rEs = armar('es', es);
  return [['es-CO', rEs], ['en', armar('en', en)], ['x-default', rEs]];
}

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Nada de CSS incrustado: así la CSP puede ser `style-src 'self'` sin excepciones.
    inlineStylesheets: 'never',
  },
  compressHTML: true,
  prefetch: false,
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: page => !page.includes('/404') && new URL(page).pathname !== '/',
      serialize(item) {
        const ruta = new URL(item.url).pathname;
        const fechas = fuentesDe(ruta).map(fechaDeArchivo).filter(Boolean);
        if (fechas.length) item.lastmod = new Date(Math.max(...fechas.map(f => +(/** @type {Date} */ (f))))).toISOString();
        item.links = alternasDeRuta(ruta).map(([lang, r]) => ({ lang, url: SITE + r }));
        item.priority = ruta.split('/').filter(Boolean).length === 1 ? 1 : ruta.split('/').length > 4 ? 0.8 : 0.7;
        return item;
      },
    }),
    cabecerasDeSeguridad,
  ],
  image: { domains: [] },
  vite: {
    build: {
      assetsInlineLimit: 0,
      cssCodeSplit: false,
    },
  },
});
