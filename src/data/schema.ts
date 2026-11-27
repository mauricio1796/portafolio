// Nodos schema.org compartidos: la persona y el sitio. Cada página agrega el suyo en Base.astro.
import { PERFIL } from './perfil';
import { LOCALE, type Idioma } from '../i18n/rutas';

export interface Miga { nombre: string; ruta: string }

export const idPersona = (site: URL) => new URL('/#persona', site).href;
export const idSitio = (site: URL) => new URL('/#sitio', site).href;

const CONOCE: Record<Idioma, string[]> = {
  es: ['Desarrollo de aplicaciones con inteligencia artificial', 'Agentes de IA', 'Modelos de lenguaje (LLM)', 'React Native', 'Expo', 'TypeScript', 'Python', 'FastAPI', 'Next.js', 'Astro', 'Supabase', 'PostgreSQL', 'Cloudflare Workers', 'Claude API', 'Claude Code', 'Desarrollo guiado por especificaciones'],
  en: ['AI application development', 'AI agents', 'Large language models', 'React Native', 'Expo', 'TypeScript', 'Python', 'FastAPI', 'Next.js', 'Astro', 'Supabase', 'PostgreSQL', 'Cloudflare Workers', 'Claude API', 'Claude Code', 'Spec-driven development'],
};

export function personaSchema(site: URL, lang: Idioma, rutaPerfil: string) {
  return {
    '@type': 'Person',
    '@id': idPersona(site),
    name: PERFIL.nombre,
    givenName: 'Mauricio',
    familyName: 'Mosquera',
    jobTitle: lang === 'es' ? 'Desarrollador de aplicaciones con IA' : 'AI application developer',
    description: lang === 'es'
      ? 'Desarrollador de aplicaciones con IA en Bogotá. Construye apps móviles, webs y agentes que funcionan en producción.'
      : 'AI application developer in Bogotá. Builds mobile apps, websites and agents that run in production.',
    url: new URL(rutaPerfil, site).href,
    image: new URL(`/og/portafolio-${lang}.png`, site).href,
    address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
    homeLocation: { '@type': 'Place', name: 'Bogotá, Colombia' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Universitaria Agustiniana' },
      { '@type': 'EducationalOrganization', name: 'SENA' },
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: lang === 'es' ? 'Desarrollador de software' : 'Software developer',
      occupationLocation: { '@type': 'Country', name: 'Colombia' },
      skills: CONOCE[lang].slice(0, 8).join(', '),
    },
    knowsAbout: CONOCE[lang],
    knowsLanguage: ['es', 'en'],
    sameAs: [PERFIL.linkedin, PERFIL.github],
    ...(PERFIL.correo ? { email: `mailto:${PERFIL.correo}` } : {}),
  };
}

export function sitioSchema(site: URL) {
  return {
    '@type': 'WebSite',
    '@id': idSitio(site),
    url: new URL('/', site).href,
    name: PERFIL.nombre,
    alternateName: 'Portafolio de Mauricio Mosquera',
    inLanguage: [LOCALE.es, LOCALE.en],
    publisher: { '@id': idPersona(site) },
    author: { '@id': idPersona(site) },
  };
}
