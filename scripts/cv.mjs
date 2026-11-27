// Genera la hoja de vida que se publica en el sitio a partir de la plantilla original
// (FinancyAi/otros/hoja-de-vida), quitando el teléfono para no exponerlo en internet.
// El original no se modifica. Uso: node scripts/cv.mjs
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const ORIGEN = join(RAIZ, '..', 'FinancyAi', 'otros', 'hoja-de-vida', 'hoja-de-vida-mauricio-mosquera.html');
const DESTINO = join(RAIZ, 'public', 'cv', 'mauricio-mosquera-hoja-de-vida.pdf');

await mkdir(join(RAIZ, 'public', 'cv'), { recursive: true });
const navegador = await chromium.launch();
const page = await navegador.newPage();
await page.goto(pathToFileURL(ORIGEN).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const quitados = await page.evaluate(() => {
  const telefonos = [...document.querySelectorAll('a[href^="tel:"]')];
  for (const a of telefonos) (a.closest('span') ?? a).remove();
  return telefonos.length;
});
if (quitados === 0) console.warn('Aviso: no se encontró un teléfono en la plantilla.');
await page.pdf({ path: DESTINO, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
await navegador.close();
console.log(`✓ ${DESTINO} (teléfonos quitados: ${quitados})`);
