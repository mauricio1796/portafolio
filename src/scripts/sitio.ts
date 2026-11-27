// Comportamiento común a todas las páginas. Sin innerHTML (la CSP exige Trusted Types): solo atributos y clases.

const $$ = <T extends Element = HTMLElement>(sel: string, raiz: ParentNode = document) => [...raiz.querySelectorAll<T>(sel)];
const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)');

/* Menú en pantallas pequeñas. */
const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
const botonMenu = document.querySelector<HTMLButtonElement>('[data-menu]');
botonMenu?.addEventListener('click', () => {
  const abierto = botonMenu.getAttribute('aria-expanded') === 'true';
  botonMenu.setAttribute('aria-expanded', String(!abierto));
  cabecera?.toggleAttribute('data-abierto', !abierto);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && cabecera?.hasAttribute('data-abierto')) {
    cabecera.removeAttribute('data-abierto');
    botonMenu?.setAttribute('aria-expanded', 'false');
    botonMenu?.focus();
  }
});

/* Clips: se reproducen solo a la vista y sin "menos movimiento"; el botón los pausa o reanuda.
   Si la persona pausa uno, no se vuelve a reproducir solo. */
const clips = $$('[data-clip]');
const pausadoPorUsuario = new WeakSet<Element>();

function marcar(clip: HTMLElement, pausado: boolean) {
  clip.toggleAttribute('data-pausado', pausado);
  const b = clip.querySelector<HTMLButtonElement>('.clip__pausa');
  if (b) b.setAttribute('aria-label', (pausado ? b.dataset.etiquetaReanudar : b.dataset.etiquetaPausar) ?? '');
}
function reproducir(clip: HTMLElement) {
  const v = clip.querySelector('video');
  if (!v) return;
  if (v.preload === 'none') v.preload = 'auto';
  v.play().then(() => marcar(clip, false), () => marcar(clip, true));
}
function pausar(clip: HTMLElement) {
  clip.querySelector('video')?.pause();
  marcar(clip, true);
}

const ioClips = new IntersectionObserver(entradas => {
  for (const e of entradas) {
    const clip = e.target as HTMLElement;
    if (e.isIntersecting && !menosMovimiento.matches && !pausadoPorUsuario.has(clip)) reproducir(clip);
    else if (!e.isIntersecting) pausar(clip);
  }
}, { threshold: 0.35 });

for (const clip of clips) {
  ioClips.observe(clip);
  clip.querySelector('.clip__pausa')?.addEventListener('click', () => {
    if (clip.hasAttribute('data-pausado')) { pausadoPorUsuario.delete(clip); reproducir(clip); }
    else { pausadoPorUsuario.add(clip); pausar(clip); }
  });
}
menosMovimiento.addEventListener('change', () => { if (menosMovimiento.matches) clips.forEach(pausar); });

/* Aparición al hacer scroll: solo lo que está por debajo de la pantalla al cargar. */
if (!menosMovimiento.matches) {
  const ioAparecer = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.setAttribute('data-visible', '');
      ioAparecer.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  for (const el of $$('[data-aparecer]')) {
    if (el.getBoundingClientRect().top < innerHeight * 0.92) { el.setAttribute('data-visible', ''); continue; }
    ioAparecer.observe(el);
  }
} else {
  for (const el of $$('[data-aparecer]')) el.setAttribute('data-visible', '');
}

/* Filtros del índice de proyectos. */
const filtros = $$<HTMLButtonElement>('[data-filtro]');
const items = $$('[data-tipos]');
for (const f of filtros) {
  f.addEventListener('click', () => {
    const valor = f.dataset.filtro ?? 'todos';
    for (const otro of filtros) otro.setAttribute('aria-pressed', String(otro === f));
    let visibles = 0;
    for (const it of items) {
      const ver = valor === 'todos' || (it.dataset.tipos ?? '').split(' ').includes(valor);
      it.hidden = !ver;
      if (ver) visibles++;
    }
    const aviso = document.querySelector('[data-filtro-aviso]');
    if (aviso) aviso.textContent = (aviso.getAttribute('data-plantilla') ?? '{n}').replace('{n}', String(visibles));
  });
}
