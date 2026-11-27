import { getCollection, type CollectionEntry } from 'astro:content';
import type { Idioma } from '../i18n/rutas';

export type Proyecto = CollectionEntry<'proyectos'>;

/** Proyectos de un idioma, en el orden definido en el frontmatter. */
export async function proyectosDe(lang: Idioma): Promise<Proyecto[]> {
  const todos = await getCollection('proyectos', p => p.data.idioma === lang);
  return todos.sort((a, b) => a.data.orden - b.data.orden);
}
