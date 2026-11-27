// Prepara los medios que ya existían (videos y capturas de FinancyAI) y arma el reel de la portada
// a partir de las grabaciones. Uso: node scripts/medios/comprimir.mjs [financyai] [reel]
import { copyFile, mkdir, readdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { ASSETS, CRUDOS, ESCRITORIO, VIDEO_PUBLICO, ffmpeg, publicarVideo } from './lib.mjs';

const FINANCYAI = join(ESCRITORIO, 'FinancyAi');
const pedidos = process.argv.slice(2);
const hacer = n => !pedidos.length || pedidos.includes(n);

if (hacer('financyai')) {
  console.log('▶ FinancyAI (medios existentes)');
  const video = join(FINANCYAI, 'sitio-web', 'public', 'video');
  const r1 = await publicarVideo(join(video, 'heroe-16x9-1080.mp4'), { slug: 'financyai', nombre: 'heroe', ancho: 1280, poster: 9.5 });
  console.log(`  ✓ heroe ${r1.ancho}×${r1.alto}`);
  const r2 = await publicarVideo(join(video, 'heroe-9x16-1080.mp4'), { slug: 'financyai', nombre: 'heroe-vertical', ancho: 540, poster: 9.5 });
  console.log(`  ✓ heroe-vertical ${r2.ancho}×${r2.alto}`);
  // Demo narrado con subtítulos: interfaz real con datos de ejemplo. Lleva audio y controles.
  const demo = join(FINANCYAI, 'otros', 'marketing', 'short-formas-de-registro', 'salida', 'Finn_formas_de_registrar_9x16_subtitulado.mp4');
  const r3 = await publicarVideo(demo, { slug: 'financyai', nombre: 'demo-registro', ancho: 720, audio: true, crf: 28, poster: 0.4 });
  console.log(`  ✓ demo-registro ${r3.ancho}×${r3.alto}`);
  // Pantallas reales de la app (datos de demostración), las mismas del sitio de FinancyAI.
  const destino = join(ASSETS, 'financyai', 'app');
  await mkdir(destino, { recursive: true });
  const origen = join(FINANCYAI, 'sitio-web', 'src', 'assets', 'app');
  for (const f of await readdir(origen)) if (f.endsWith('.webp')) await copyFile(join(origen, f), join(destino, f));
  console.log('  ✓ pantallas de la app copiadas');
}

if (hacer('reel')) {
  console.log('▶ Reel de la portada');
  // Tramos de 4 s de varias grabaciones, con fundido corto entre cada uno.
  const tramos = [
    ['financyai', 'sitio.mp4', 0.5],
    ['agencia', 'tablero.mp4', 1.0],
    ['insightlab-ai', 'flujo.mp4', 29],
    ['dojo-sdd', 'panel.mp4', 13],
    ['la-casa-el-barbero', 'sistema-navaja.mp4', 15.2],
    ['la-casa-el-barbero', 'landing.mp4', 1.0],
  ];
  const tmp = join(CRUDOS, 'reel');
  await rm(tmp, { recursive: true, force: true });
  await mkdir(tmp, { recursive: true });
  const partes = [];
  for (const [i, [slug, archivo, desde]] of tramos.entries()) {
    const salida = join(tmp, `p${i}.mp4`);
    ffmpeg(['-ss', String(desde), '-t', '4', '-i', join(CRUDOS, slug, archivo),
      '-vf', 'scale=1280:800:force_original_aspect_ratio=increase,crop=1280:800,fps=30,format=yuv420p,fade=t=in:st=0:d=0.3,fade=t=out:st=3.7:d=0.3',
      '-an', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', salida]);
    partes.push(salida);
  }
  const lista = join(tmp, 'lista.txt');
  await writeFile(lista, partes.map(p => `file '${p.replace(/\\/g, '/')}'`).join('\n'));
  const unido = join(tmp, 'reel.mp4');
  ffmpeg(['-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', unido]);
  const r = await publicarVideo(unido, { slug: 'portada', nombre: 'reel', ancho: 1280, crf: 28, poster: 1.2 });
  console.log(`  ✓ reel ${r.ancho}×${r.alto}`);
}
void VIDEO_PUBLICO;
