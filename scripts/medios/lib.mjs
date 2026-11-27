// Utilidades para producir los medios del portafolio: levantar cada proyecto, grabar la pantalla del
// navegador fotograma a fotograma (CDP screencast, mucho más nítido que la grabación nativa de Playwright),
// tomar capturas y comprimir con ffmpeg.
import { spawn, spawnSync } from 'node:child_process';
import { mkdir, rm, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';

export const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
export const CRUDOS = join(RAIZ, 'medios-crudos');
export const VIDEO_PUBLICO = join(RAIZ, 'public', 'video');
export const ASSETS = join(RAIZ, 'src', 'assets', 'proyectos');
export const ESCRITORIO = join(RAIZ, '..');

const espera = ms => new Promise(r => setTimeout(r, ms));

/** Ejecuta ffmpeg y lanza error con la salida si falla. */
export function ffmpeg(args) {
  const r = spawnSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error(`ffmpeg falló: ${args.join(' ')}\n${r.stderr}`);
  return r;
}

/** Levanta un proyecto y espera a que la URL responda. Devuelve una función para detenerlo. */
export async function iniciarServidor({ comando, cwd, url, env = {}, timeout = 90_000 }) {
  const proc = spawn(comando, { cwd, shell: true, env: { ...process.env, BROWSER: 'none', ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
  let salida = '';
  proc.stdout.on('data', d => { salida += d; });
  proc.stderr.on('data', d => { salida += d; });
  const inicio = Date.now();
  while (Date.now() - inicio < timeout) {
    try {
      const r = await fetch(url, { redirect: 'manual' });
      if (r.status < 500) break;
    } catch { /* aún no responde */ }
    if (proc.exitCode !== null) throw new Error(`El servidor terminó antes de responder:\n${salida.slice(-2000)}`);
    await espera(700);
  }
  if (Date.now() - inicio >= timeout) throw new Error(`Tiempo agotado esperando ${url}\n${salida.slice(-2000)}`);
  return () => {
    if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
    else proc.kill('SIGTERM');
  };
}

/** Cursor visible para las grabaciones (en headless el puntero no se ve). Solo usa APIs del DOM, sin innerHTML. */
export const SCRIPT_CURSOR = `(() => {
  const crear = () => {
    if (document.getElementById('__cursor-grabacion')) return;
    const c = document.createElement('div');
    c.id = '__cursor-grabacion';
    Object.assign(c.style, { position: 'fixed', left: '0', top: '0', width: '22px', height: '22px', marginLeft: '-11px', marginTop: '-11px',
      borderRadius: '50%', background: 'rgba(242,119,74,.85)', border: '2px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,.35)',
      zIndex: '2147483647', pointerEvents: 'none', transition: 'transform .15s ease-out', transform: 'translate(-100px,-100px)' });
    document.documentElement.appendChild(c);
    let x = -100, y = -100;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; c.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }, true);
    addEventListener('mousedown', () => { c.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(.7)'; }, true);
    addEventListener('mouseup', () => { c.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }, true);
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', crear); else crear();
})();`;

/** Desplazamiento suave con easing (como una persona usando la rueda o el trackpad). */
export async function desplazar(page, { hasta, duracion = 4000, selector }) {
  await page.evaluate(async ({ hasta, duracion, selector }) => {
    const el = selector ? document.querySelector(selector) : null;
    const scroller = el ?? document.scrollingElement;
    const max = scroller.scrollHeight - scroller.clientHeight;
    const destino = hasta === 'fin' ? max : hasta === 'inicio' ? 0 : typeof hasta === 'number' ? Math.min(max, hasta)
      : Math.min(max, (document.querySelector(hasta)?.getBoundingClientRect().top ?? 0) + scroller.scrollTop - 80);
    const origen = scroller.scrollTop;
    const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const t0 = performance.now();
    await new Promise(fin => {
      const paso = ahora => {
        const t = Math.min(1, (ahora - t0) / duracion);
        scroller.scrollTop = origen + (destino - origen) * ease(t);
        if (t < 1) requestAnimationFrame(paso); else fin();
      };
      requestAnimationFrame(paso);
    });
  }, { hasta, duracion, selector });
}

/** Mueve el mouse de forma visible hasta un elemento y opcionalmente hace clic. */
export async function irA(page, selector, { clic = false, pasos = 25 } = {}) {
  const loc = page.locator(selector).first();
  await loc.scrollIntoViewIfNeeded();
  const caja = await loc.boundingBox();
  if (!caja) throw new Error(`No se ve el elemento ${selector}`);
  await page.mouse.move(caja.x + caja.width / 2, caja.y + caja.height / 2, { steps: pasos });
  if (clic) { await espera(250); await page.mouse.down(); await espera(90); await page.mouse.up(); }
}

/**
 * Graba la pestaña con CDP screencast mientras corre `accion(page)`.
 * Guarda los fotogramas JPEG con su tiempo y arma un MP4 intermedio a 30 fps casi sin pérdida.
 */
export async function grabar(page, salidaMp4, accion, { anchoMax = 1920, altoMax = 1920 } = {}) {
  const dirFrames = salidaMp4.replace(/\.mp4$/, '-frames');
  await rm(dirFrames, { recursive: true, force: true });
  await mkdir(dirFrames, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  const escrituras = [];
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    const nombre = `f${String(frames.length).padStart(6, '0')}.jpg`;
    frames.push({ nombre, t: metadata.timestamp });
    escrituras.push(writeFile(join(dirFrames, nombre), Buffer.from(data, 'base64')));
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: anchoMax, maxHeight: altoMax, everyNthFrame: 1 });
  await espera(400);
  await accion(page);
  await espera(300);
  const tFin = Date.now() / 1000;
  await cdp.send('Page.stopScreencast');
  await Promise.all(escrituras);
  await cdp.detach();
  if (frames.length < 2) throw new Error('La grabación no produjo fotogramas');

  // Lista para el demuxer concat con la duración real de cada fotograma.
  const lineas = ['ffconcat version 1.0'];
  frames.forEach((f, i) => {
    const sig = frames[i + 1]?.t ?? Math.max(f.t + 0.04, tFin);
    lineas.push(`file '${f.nombre}'`, `duration ${Math.max(0.001, sig - f.t).toFixed(4)}`);
  });
  lineas.push(`file '${frames.at(-1).nombre}'`);
  const lista = join(dirFrames, 'lista.txt');
  await writeFile(lista, lineas.join('\n'));
  await mkdir(dirname(salidaMp4), { recursive: true });
  ffmpeg(['-f', 'concat', '-safe', '0', '-i', lista, '-vf', 'fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-movflags', '+faststart', salidaMp4]);
  await rm(dirFrames, { recursive: true, force: true });
  return salidaMp4;
}

/**
 * Comprime un video para la web: MP4 (H.264) y WebM (VP9), sin audio salvo que se pida,
 * y un póster JPG en src/assets para que Astro lo optimice.
 */
export async function publicarVideo(entrada, { slug, nombre, ancho, inicio = 0, duracion, audio = false, crf = 27, poster = 0.6, filtro = '' }) {
  const dirVideo = join(VIDEO_PUBLICO, slug);
  const dirAssets = join(ASSETS, slug);
  await mkdir(dirVideo, { recursive: true });
  await mkdir(dirAssets, { recursive: true });
  const corte = [...(inicio ? ['-ss', String(inicio)] : []), ...(duracion ? ['-t', String(duracion)] : [])];
  const vf = [filtro, `scale=${ancho}:-2:flags=lanczos`, 'format=yuv420p'].filter(Boolean).join(',');
  const a = audio ? ['-c:a', 'aac', '-b:a', '96k', '-ac', '2'] : ['-an'];
  const aw = audio ? ['-c:a', 'libopus', '-b:a', '80k'] : ['-an'];
  const mp4 = join(dirVideo, `${nombre}.mp4`);
  const webm = join(dirVideo, `${nombre}.webm`);
  ffmpeg([...corte, '-i', entrada, '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-profile:v', 'high', '-movflags', '+faststart', ...a, mp4]);
  ffmpeg([...corte, '-i', entrada, '-vf', vf, '-c:v', 'libvpx-vp9', '-crf', String(crf + 9), '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', ...aw, webm]);
  const posterJpg = join(dirAssets, `${nombre}-poster.jpg`);
  ffmpeg(['-ss', String(poster), '-i', mp4, '-frames:v', '1', '-q:v', '3', posterJpg]);
  const dims = spawnSync(ffmpegPath, ['-hide_banner', '-i', mp4], { encoding: 'utf8' }).stderr.match(/, (\d{2,5})x(\d{2,5})[, ]/);
  return { mp4, webm, posterJpg, ancho: Number(dims?.[1]), alto: Number(dims?.[2]) };
}

/** Convierte una captura PNG a JPG de alta calidad en src/assets (Astro genera AVIF/WebP al compilar). */
export function publicarImagen(entrada, salida, { ancho, recorte } = {}) {
  // Nunca agranda: si la captura es más chica que `ancho`, queda en su tamaño original.
  const filtros = [recorte && `crop=${recorte}`, ancho && `scale='min(${ancho},iw)':-2:flags=lanczos`].filter(Boolean);
  ffmpeg(['-i', entrada, ...(filtros.length ? ['-vf', filtros.join(',')] : []), '-q:v', '2', salida]);
  return salida;
}

/** Bloquea analítica y rastreadores de terceros mientras se graba (no ensuciar métricas de clientes). */
export async function bloquearRastreadores(context) {
  const patrones = /(googletagmanager|google-analytics|analytics\.google|doubleclick|hotjar|contentsquare|clarity\.ms|hs-scripts|hs-analytics|hs-banner|hscollectedforms|hubspot|hsforms|facebook\.net|connect\.facebook|emailjs|tiktok\.com\/i18n|posthog|segment\.io|sentry)/i;
  await context.route(url => patrones.test(url.toString()), r => r.abort());
}

export async function existe(p) { return existsSync(p); }
export async function listar(p) { return existsSync(p) ? readdir(p) : []; }
