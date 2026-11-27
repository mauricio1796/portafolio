// Captura de página completa para revisar un proyecto antes de guionizar su recorrido.
// Uso: node scripts/medios/explorar.mjs <url> <salida.png> [ancho] [alto]
import { chromium } from 'playwright';
import { bloquearRastreadores } from './lib.mjs';

const [url, salida, ancho = '1440', alto = '900'] = process.argv.slice(2);
const navegador = await chromium.launch();
const context = await navegador.newContext({ viewport: { width: Number(ancho), height: Number(alto) }, deviceScaleFactor: 1 });
await bloquearRastreadores(context);
const page = await context.newPage();
page.on('pageerror', e => console.error('[error de página]', e.message));
await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 }).catch(e => console.error('[goto]', e.message));
await page.waitForTimeout(2500);
// Recorre la página para disparar animaciones de entrada antes de la captura completa.
await page.evaluate(async () => {
  for (let y = 0; y < document.scrollingElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
  scrollTo(0, 0);
});
await page.waitForTimeout(800);
await page.screenshot({ path: salida, fullPage: true });
const texto = await page.evaluate(() => document.body.innerText.slice(0, 1500));
console.log(texto);
await navegador.close();
