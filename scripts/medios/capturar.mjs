// Graba los recorridos de cada proyecto y produce los medios finales del portafolio.
// Requiere que cada proyecto esté corriendo en local (ver PROYECTOS[].url) salvo los que se abren como archivo.
// Uso: node scripts/medios/capturar.mjs [proyecto ...]   (sin argumentos: todos)
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import { CRUDOS, ASSETS, ESCRITORIO, SCRIPT_CURSOR, grabar, desplazar, irA, publicarVideo, publicarImagen, bloquearRastreadores } from './lib.mjs';

const espera = ms => new Promise(r => setTimeout(r, ms));
/** Posición vertical (px desde arriba) del primer título que contiene el texto. */
const posicionDe = (p, texto) => p.evaluate(t => {
  const el = [...document.querySelectorAll('h1,h2,h3,h4,p,span,div')].find(e => e.children.length < 6 && (e.textContent || '').trim().startsWith(t));
  return el ? Math.max(0, el.getBoundingClientRect().top + scrollY - 70) : 0;
}, texto);
const ESCRITORIO_VP = { width: 1440, height: 900 };
const MOVIL_VP = { width: 390, height: 844 };

/** Graba una toma: abre la URL, ejecuta el recorrido y publica el clip. Devuelve las dimensiones finales. */
async function toma(navegador, { slug, nombre, url, vp = ESCRITORIO_VP, dpr = 1, movil = false, recorrido, ancho = 1280, capturas = [], estado, ocultar = [], poster = 0.8 }) {
  const context = await navegador.newContext({ viewport: vp, deviceScaleFactor: dpr, isMobile: movil, hasTouch: movil, storageState: estado, reducedMotion: 'no-preference', locale: 'es-CO' });
  await bloquearRastreadores(context);
  await context.addInitScript(SCRIPT_CURSOR);
  // Ventanas emergentes que taparían la grabación (boletines, encuestas): se ocultan sin tocar el proyecto.
  if (ocultar.length) {
    await context.addInitScript(sels => {
      setInterval(() => {
        for (const el of document.querySelectorAll(sels.join(','))) el.style.setProperty('display', 'none', 'important');
        if (document.body) { document.body.style.removeProperty('overflow'); document.documentElement.style.removeProperty('overflow'); }
      }, 200);
    }, ocultar);
  }
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 }).catch(() => {});
  await espera(1500);
  const crudo = join(CRUDOS, slug, `${nombre}.mp4`);
  await grabar(page, crudo, async p => {
    await page.mouse.move(vp.width * 0.6, vp.height * 0.55);
    await recorrido(p, async (archivo) => {
      const png = join(CRUDOS, slug, `${archivo}.png`);
      await page.evaluate(() => { const c = document.getElementById('__cursor-grabacion'); if (c) c.style.opacity = '0'; });
      await page.screenshot({ path: png });
      await page.evaluate(() => { const c = document.getElementById('__cursor-grabacion'); if (c) c.style.opacity = '1'; });
      capturas.push(png);
    });
  }, { anchoMax: vp.width * dpr, altoMax: vp.height * dpr });
  await context.close();
  const pub = await publicarVideo(crudo, { slug, nombre, ancho, poster });
  console.log(`  ✓ ${slug}/${nombre}: ${pub.ancho}×${pub.alto}`);
  return pub;
}

async function guardarCapturas(slug, pngs, ancho = 1600) {
  await mkdir(join(ASSETS, slug), { recursive: true });
  for (const png of pngs) {
    const nombre = png.split(/[\\/]/).pop().replace(/\.png$/, '.jpg');
    publicarImagen(png, join(ASSETS, slug, nombre), { ancho });
  }
}

const PROYECTOS = {
  async financyai(nav) {
    const caps = [];
    await toma(nav, {
      slug: 'financyai', nombre: 'sitio', url: 'http://localhost:4322/', capturas: caps,
      recorrido: async (p, foto) => {
        await espera(2500);
        await foto('sitio-inicio');
        await desplazar(p, { hasta: 1500, duracion: 5000 });
        await espera(1200);
        await desplazar(p, { hasta: 3600, duracion: 5500 });
        await espera(1200);
        await desplazar(p, { hasta: 'inicio', duracion: 3000 });
        await espera(800);
      },
    });
    const capsMovil = [];
    await toma(nav, {
      slug: 'financyai', nombre: 'sitio-movil', url: 'http://localhost:4322/', vp: MOVIL_VP, dpr: 2, movil: true, ancho: 540, capturas: capsMovil,
      recorrido: async (p, foto) => {
        await espera(2000);
        await foto('sitio-movil-inicio');
        await desplazar(p, { hasta: 2600, duracion: 9000 });
        await espera(1000);
      },
    });
    await guardarCapturas('financyai', caps);
    await guardarCapturas('financyai', capsMovil, 780);
  },

  async 'dojo-sdd'(nav) {
    const caps = [];
    const clic = async (p, texto) => { await irA(p, `nav >> text="${texto}"`, { clic: true }).catch(() => irA(p, `text="${texto}"`, { clic: true })); await espera(1800); };
    await toma(nav, {
      slug: 'dojo-sdd', nombre: 'panel', url: 'http://127.0.0.1:8765/', capturas: caps,
      recorrido: async (p, foto) => {
        await espera(1500);
        await foto('panel-inicio');
        await desplazar(p, { hasta: 700, duracion: 3500 });
        await espera(800);
        await desplazar(p, { hasta: 'inicio', duracion: 1800 });
        await clic(p, 'Ruta de retos');
        await foto('panel-ruta');
        await desplazar(p, { hasta: 600, duracion: 3000 });
        await clic(p, 'Competencias');
        await espera(800);
        await foto('panel-competencias');
        await clic(p, 'Bitácora');
        await foto('panel-bitacora');
        await clic(p, 'Inicio');
      },
    });
    await guardarCapturas('dojo-sdd', caps);
  },

  async 'insightlab-ai'(nav) {
    const ids = JSON.parse(readFileSync(join(CRUDOS, 'insightlab-ids.json'), 'utf8'));
    const P = `http://127.0.0.1:3000/projects/${ids.proyecto}`;
    const cuenta = JSON.parse(readFileSync(join(CRUDOS, 'insightlab-demo.json'), 'utf8'));
    // Inicia sesión una vez (cuenta local de la base de demostración) y reutiliza la sesión en la grabación.
    const ctx = await nav.newContext();
    const pg = await ctx.newPage();
    await pg.goto('http://127.0.0.1:3000/login', { waitUntil: 'networkidle' });
    if (pg.url().includes('/login')) {
      await pg.fill('input[type=email]', cuenta.correo);
      await pg.fill('input[type=password]', cuenta.clave);
      await pg.click('button[type=submit]');
      await pg.waitForURL(/dashboard/);
    }
    const estado = await ctx.storageState();
    await ctx.close();
    const caps = [];
    await toma(nav, {
      slug: 'insightlab-ai', nombre: 'flujo', url: P, estado, capturas: caps,
      recorrido: async (p, foto) => {
        await espera(1500);
        await foto('resumen');
        await irA(p, 'a:has-text("Encuestas") >> nth=0', { clic: true }); await espera(1500);
        await irA(p, 'a:has-text("Hábitos financieros")', { clic: true }).catch(() => p.goto(`${P}/surveys/${ids.encuesta}`));
        await espera(1800);
        await irA(p, 'button:has-text("2. ¿Cómo registras")', { clic: true }); await espera(1200);
        await irA(p, 'button:has-text("3. ¿Qué tan importante")', { clic: true }); await espera(1400);
        await foto('encuesta');
        await irA(p, 'button:has-text("Vista previa")', { clic: true }); await espera(2000);
        await foto('vista-previa');
        await irA(p, 'a:has-text("Simulaciones")', { clic: true }); await espera(1500);
        await p.goto(`${P}/simulations/${ids.simulacion}`, { waitUntil: 'networkidle' }); await espera(1800);
        await foto('simulacion');
        await desplazar(p, { hasta: 600, duracion: 2500 });
        await irA(p, 'a:has-text("Resultados")', { clic: true }); await espera(2500);
        await foto('resultados');
        await desplazar(p, { hasta: 1400, duracion: 4500 });
        await espera(800);
        await desplazar(p, { hasta: 'inicio', duracion: 1500 });
        await irA(p, 'button:has-text("Cruces")', { clic: true }); await espera(2200);
        await foto('cruces');
        await irA(p, 'a:has-text("Informes")', { clic: true }); await espera(2000);
        await foto('informes');
      },
    });
    await guardarCapturas('insightlab-ai', caps);
  },

  async 'la-casa-el-barbero'(nav) {
    const caps = [];
    await toma(nav, {
      slug: 'la-casa-el-barbero', nombre: 'landing', url: 'http://localhost:5173/', capturas: caps, poster: 4.5,
      recorrido: async (p, foto) => {
        await espera(3500);
        await foto('landing-inicio');
        await desplazar(p, { hasta: 950, duracion: 3500 }); await espera(1800);
        await foto('landing-servicios');
        await desplazar(p, { hasta: 1900, duracion: 3500 }); await espera(1800);
        await foto('landing-galeria');
        await desplazar(p, { hasta: 3600, duracion: 4500 }); await espera(1500);
        await desplazar(p, { hasta: 'inicio', duracion: 2500 }); await espera(800);
      },
    });
    const capsMovil = [];
    await toma(nav, {
      slug: 'la-casa-el-barbero', nombre: 'landing-movil', url: 'http://localhost:5173/', vp: MOVIL_VP, dpr: 2, movil: true, ancho: 540, capturas: capsMovil, poster: 4.5,
      recorrido: async (p, foto) => {
        await espera(3500);
        await foto('landing-movil-inicio');
        await desplazar(p, { hasta: 2400, duracion: 8000 }); await espera(1200);
        await foto('landing-movil-servicios');
      },
    });
    await guardarCapturas('la-casa-el-barbero', caps);
    await guardarCapturas('la-casa-el-barbero', capsMovil, 780);
  },

  // Sistema visual del SaaS de la barbería (propuesta de diseño en HTML), con sus pantallas clave.
  async navaja(nav) {
    const caps = [];
    const html = join(ESCRITORIO, 'LaCasaELBarbero', 'docs', 'propuesta-visual', 'sistema-visual-navaja.html');
    await toma(nav, {
      slug: 'la-casa-el-barbero', nombre: 'sistema-navaja', url: pathToFileURL(html).href, capturas: caps,
      recorrido: async (p, foto) => {
        await espera(1500);
        await foto('navaja-inicio');
        await desplazar(p, { hasta: await posicionDe(p, 'Cuero, papel y tinta'), duracion: 4000 }); await espera(1200);
        await foto('navaja-color');
        await desplazar(p, { hasta: await posicionDe(p, 'Las piezas que se repiten'), duracion: 4000 }); await espera(1200);
        await foto('navaja-componentes');
        await desplazar(p, { hasta: await posicionDe(p, 'Las cinco que más se van a usar'), duracion: 4000 }); await espera(1500);
        await foto('navaja-pantallas');
        await desplazar(p, { hasta: (await posicionDe(p, 'Las cinco que más se van a usar')) + 820, duracion: 3500 }); await espera(1500);
        await foto('navaja-pantallas-2');
        await desplazar(p, { hasta: await posicionDe(p, 'Lo que cada negocio personaliza'), duracion: 4000 }); await espera(1200);
        await foto('navaja-personaliza');
      },
    });
    await guardarCapturas('la-casa-el-barbero', caps);
  },

  async techmax(nav) {
    const caps = [];
    await toma(nav, {
      slug: 'techmax', nombre: 'landing', url: 'http://127.0.0.1:3090/', capturas: caps, ocultar: ['#nl-popup', '.nl-popup', '.nl-overlay'], poster: 3.5,
      recorrido: async (p, foto) => {
        await espera(3000);
        await foto('landing-inicio');
        await desplazar(p, { hasta: 1100, duracion: 4000 }); await espera(1500);
        await desplazar(p, { hasta: 2600, duracion: 4500 }); await espera(1500);
        await foto('landing-proceso');
        await desplazar(p, { hasta: 4200, duracion: 4500 }); await espera(1000);
        await desplazar(p, { hasta: 'inicio', duracion: 2500 });
      },
    });
    const capsMovil = [];
    await toma(nav, {
      slug: 'techmax', nombre: 'landing-movil', url: 'http://127.0.0.1:3090/', vp: MOVIL_VP, dpr: 2, movil: true, ancho: 540, capturas: capsMovil, ocultar: ['#nl-popup', '.nl-popup', '.nl-overlay'], poster: 3.5,
      recorrido: async (p, foto) => {
        await espera(3000);
        await foto('landing-movil-inicio');
        await desplazar(p, { hasta: 2200, duracion: 8000 }); await espera(1000);
      },
    });
    await guardarCapturas('techmax', caps);
    await guardarCapturas('techmax', capsMovil, 780);
  },

  async agencia(nav) {
    const caps = [];
    await toma(nav, {
      slug: 'agencia', nombre: 'tablero', url: 'http://127.0.0.1:5280/', capturas: caps, poster: 1.2,
      recorrido: async (p, foto) => {
        await espera(2500);
        await foto('tablero-inicio');
        await irA(p, 'text="Cuánto lo ven"').catch(() => {}); await espera(1200);
        await desplazar(p, { hasta: 780, duracion: 4500 }); await espera(1500);
        await foto('tablero-estudio');
        await desplazar(p, { hasta: await posicionDe(p, 'Próximos 7 días'), duracion: 3500 }); await espera(1500);
        await foto('tablero-calendario');
        await desplazar(p, { hasta: (await posicionDe(p, 'Tendencias')) - 20, duracion: 2500 }); await espera(1500);
        await foto('tablero-tendencias');
        await desplazar(p, { hasta: 'inicio', duracion: 3000 }); await espera(800);
      },
    });
    await guardarCapturas('agencia', caps);
    // Acercamiento al panel de métricas (columna derecha del inicio).
    publicarImagen(join(CRUDOS, 'agencia', 'tablero-inicio.png'), join(ASSETS, 'agencia', 'tablero-metricas.jpg'), { recorte: '600:720:822:84' });
  },
};

const pedidos = process.argv.slice(2);
const lista = pedidos.length ? pedidos : Object.keys(PROYECTOS);
const navegador = await chromium.launch({ args: ['--allow-file-access-from-files'] });
try {
  for (const nombre of lista) {
    if (!PROYECTOS[nombre]) throw new Error(`Proyecto desconocido: ${nombre}`);
    console.log(`▶ ${nombre}`);
    await PROYECTOS[nombre](navegador);
  }
} finally {
  await navegador.close();
}
