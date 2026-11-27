// Genera las imágenes para redes sociales (1200×630) de la portada en cada idioma: public/og/portafolio-<idioma>.png
// Uso: node scripts/og.mjs
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const fuente = pathToFileURL(join(RAIZ, 'node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2')).href;
const mono = pathToFileURL(join(RAIZ, 'node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')).href;
const TEXTOS = {
  es: { rol: 'Desarrollador de aplicaciones con IA', frase: 'Construyo productos reales con IA, de la idea a la tienda de apps.', pie: 'Apps móviles · Webs · Agentes · Bogotá, Colombia' },
  en: { rol: 'AI application developer', frase: 'I build real products with AI, from idea to app store.', pie: 'Mobile apps · Websites · Agents · Bogotá, Colombia' },
};

const html = t => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: 'IS'; src: url('${fuente}') format('woff2'); font-weight: 100 900; }
@font-face { font-family: 'GM'; src: url('${mono}') format('woff2'); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: oklch(0.71 0.185 43); color: oklch(0.21 0.018 45); font-family: 'IS'; padding: 64px 72px; display: flex; flex-direction: column; justify-content: space-between; }
.fila { display: flex; align-items: center; gap: 20px; }
.sello { width: 76px; height: 76px; border-radius: 18px; background: oklch(0.21 0.018 45); color: oklch(0.71 0.185 43); font-family: 'GM'; font-weight: 600; font-size: 30px; display: grid; place-items: center; }
.nombre { font-size: 34px; font-weight: 650; letter-spacing: -0.01em; }
.rol { font-family: 'GM'; font-size: 19px; letter-spacing: 0.06em; text-transform: uppercase; margin-top: 4px; }
h1 { font-size: 74px; line-height: 0.98; letter-spacing: -0.04em; font-weight: 680; max-width: 980px; }
.pie { font-family: 'GM'; font-size: 20px; letter-spacing: 0.04em; border-top: 2px solid oklch(0.21 0.018 45 / 0.35); padding-top: 20px; }
</style></head><body>
<div class="fila"><div class="sello">MM</div><div><div class="nombre">Mauricio Mosquera</div><div class="rol">${t.rol}</div></div></div>
<h1>${t.frase}</h1>
<div class="pie">${t.pie}</div>
</body></html>`;

const navegador = await chromium.launch();
const page = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
await mkdir(join(RAIZ, 'public', 'og'), { recursive: true });
for (const [lang, t] of Object.entries(TEXTOS)) {
  const tmp = join(RAIZ, 'medios-crudos', `og-${lang}.html`);
  await writeFile(tmp, html(t));
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(RAIZ, 'public', 'og', `portafolio-${lang}.png`) });
  console.log(`✓ public/og/portafolio-${lang}.png`);
}
await navegador.close();
