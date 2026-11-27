// Datos personales públicos. Lo que esté vacío no se muestra en el sitio.
export const PERFIL = {
  nombre: 'Mauricio Mosquera',
  iniciales: 'MM',
  ciudad: 'Bogotá, Colombia',
  github: 'https://github.com/mauricio1796',
  linkedin: 'https://www.linkedin.com/in/mauricio-mosquera-8820b3332',
  /** Correo público de contacto. */
  correo: 'mauriciomosquera1796@gmail.com',
  /** Hoja de vida descargable (public/cv/), generada con scripts/cv.mjs sin el teléfono. */
  cv: '/cv/mauricio-mosquera-hoja-de-vida.pdf',
  financyai: 'https://financyai.net/',
  /** Código fuente de este sitio. */
  repo: 'https://github.com/mauricio1796/portafolio',
} as const;
