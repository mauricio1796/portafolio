// Rutas del sitio en cada idioma. Cada página conoce su equivalente en el otro idioma
// para el selector y para las etiquetas hreflang.
export const IDIOMAS = ['es', 'en'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const LOCALE: Record<Idioma, string> = { es: 'es-CO', en: 'en' };
export const OG_LOCALE: Record<Idioma, string> = { es: 'es_CO', en: 'en_US' };

const RUTAS = {
  inicio: { es: '/es/', en: '/en/' },
  proyectos: { es: '/es/proyectos/', en: '/en/projects/' },
  proceso: { es: '/es/como-trabajo/', en: '/en/how-i-work/' },
  servicios: { es: '/es/servicios/', en: '/en/services/' },
  sobre: { es: '/es/sobre-mi/', en: '/en/about/' },
  laboratorio: { es: '/es/laboratorio/', en: '/en/lab/' },
  contacto: { es: '/es/contacto/', en: '/en/contact/' },
} as const satisfies Record<string, Record<Idioma, string>>;

export type ClaveRuta = keyof typeof RUTAS;

export const ruta = (clave: ClaveRuta, lang: Idioma): string => RUTAS[clave][lang];
export const rutaProyecto = (slug: string, lang: Idioma): string => `${RUTAS.proyectos[lang]}${slug}/`;
export const otroIdioma = (lang: Idioma): Idioma => (lang === 'es' ? 'en' : 'es');

/** Rutas equivalentes de una página en ambos idiomas. */
export type Alternas = Record<Idioma, string>;
export const alternasDe = (clave: ClaveRuta): Alternas => ({ es: RUTAS[clave].es, en: RUTAS[clave].en });
export const alternasProyecto = (slug: string): Alternas => ({ es: rutaProyecto(slug, 'es'), en: rutaProyecto(slug, 'en') });
