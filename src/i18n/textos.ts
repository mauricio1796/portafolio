import type { Idioma } from './rutas';

// Textos compartidos (navegación, pie, etiquetas). El contenido propio de cada página vive en su vista.
const TEXTOS = {
  es: {
    saltar: 'Saltar al contenido',
    menu: 'Menú',
    nav: { proyectos: 'Proyectos', proceso: 'Cómo trabajo', servicios: 'Servicios', sobre: 'Sobre mí', contacto: 'Contacto' },
    cambiarIdioma: 'Read in English',
    idiomaCorto: 'EN',
    rol: 'Desarrollador de aplicaciones con IA',
    pie: {
      explorar: 'Explorar',
      enlaces: 'En otros sitios',
      laboratorio: 'Laboratorio',
      cv: 'Hoja de vida (PDF)',
      codigo: 'Ver el código',
      hecho: 'Sitio construido con Astro y Claude Code. Sin rastreadores.',
      derechos: 'Todos los derechos reservados.',
    },
    estado: { live: 'En producción', beta: 'En beta', diseno: 'En diseño', entregado: 'Entregado' },
    tipo: { movil: 'App móvil', web: 'Web', ia: 'IA', clientes: 'Cliente', herramientas: 'Herramientas' },
    verCaso: 'Ver caso de estudio',
    pausar: 'Pausar video',
    reanudar: 'Reproducir video',
    abreEnNuevaPestana: '(se abre en otra pestaña)',
  },
  en: {
    saltar: 'Skip to content',
    menu: 'Menu',
    nav: { proyectos: 'Projects', proceso: 'How I work', servicios: 'Services', sobre: 'About', contacto: 'Contact' },
    cambiarIdioma: 'Leer en español',
    idiomaCorto: 'ES',
    rol: 'AI application developer',
    pie: {
      explorar: 'Explore',
      enlaces: 'Elsewhere',
      laboratorio: 'Lab',
      cv: 'Resume (PDF, in Spanish)',
      codigo: 'View the source',
      hecho: 'Built with Astro and Claude Code. No trackers.',
      derechos: 'All rights reserved.',
    },
    estado: { live: 'In production', beta: 'In beta', diseno: 'In design', entregado: 'Delivered' },
    tipo: { movil: 'Mobile app', web: 'Web', ia: 'AI', clientes: 'Client', herramientas: 'Tooling' },
    verCaso: 'Read the case study',
    pausar: 'Pause video',
    reanudar: 'Play video',
    abreEnNuevaPestana: '(opens in a new tab)',
  },
} as const;

export const textos = (lang: Idioma) => TEXTOS[lang];
