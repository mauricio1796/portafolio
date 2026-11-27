// Genera los íconos del sitio a partir del sello MM: favicon.ico, apple-touch-icon y los del manifiesto.
// Uso: node scripts/iconos.mjs
import { chromium } from 'playwright';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { writeFile } from 'node:fs/promises';
import ffmpegPath from 'ffmpeg-static';
import { spawnSync } from 'node:child_process';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const PUBLIC = join(RAIZ, 'public');
const mono = pathToFileURL(join(RAIZ, 'node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')).href;
const html = (tam, redondeo) => `<!doctype html><html><head><style>
@font-face { font-family: 'GM'; src: url('${mono}') format('woff2'); font-weight: 100 900; }
* { margin: 0; } html, body { width: ${tam}px; height: ${tam}px; background: transparent; }
div { width: ${tam}px; height: ${tam}px; border-radius: ${redondeo}px; background: oklch(0.21 0.018 45); color: oklch(0.71 0.185 43);
  display: grid; place-items: center; font-family: 'GM'; font-weight: 650; font-size: ${Math.round(tam * 0.42)}px; letter-spacing: -0.04em; }
</style></head><body><div>MM</div></body></html>`;

const navegador = await chromium.launch();
const page = await navegador.newPage();
const tmp = join(RAIZ, 'medios-crudos', 'icono.html');
for (const [nombre, tam, redondeo] of [['apple-touch-icon.png', 180, 0], ['icon-192.png', 192, 40], ['icon-512.png', 512, 108], ['icon-32.png', 32, 7]]) {
  await page.setViewportSize({ width: tam, height: tam });
  await writeFile(tmp, html(tam, redondeo));
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(PUBLIC, nombre), omitBackground: true });
  console.log(`✓ public/${nombre}`);
}
await navegador.close();
const r = spawnSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-i', join(PUBLIC, 'icon-32.png'), join(PUBLIC, 'favicon.ico')]);
if (r.status !== 0) throw new Error(String(r.stderr));
console.log('✓ public/favicon.ico');
