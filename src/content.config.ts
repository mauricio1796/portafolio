import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un archivo Markdown por proyecto y por idioma: src/content/proyectos/<idioma>/<slug>.md
// El frontmatter alimenta las piezas fijas del caso de estudio; el cuerpo Markdown cuenta los retos,
// los resultados y los aprendizajes.
const proyectos = defineCollection({
  // El id incluye el idioma (es/financyai); si no, el campo `slug` haría chocar las dos versiones.
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: ({ image }) => {
    const video = z.object({
      /** Ruta en public/ sin extensión: se sirven .webm y .mp4 con el mismo nombre. */
      src: z.string().startsWith('/video/'),
      poster: image(),
      ancho: z.number().int().positive(),
      alto: z.number().int().positive(),
      alt: z.string().min(10),
    });
    return z.object({
      titulo: z.string(),
      /** Título para buscadores (máx. 47 caracteres); si falta se usa `titulo`. */
      tituloSeo: z.string().max(47).optional(),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      idioma: z.enum(['es', 'en']),
      orden: z.number().int(),
      destacado: z.boolean().default(false),
      /** Texto corto para listas y para la cabecera del caso. */
      resumen: z.string().max(220),
      /** Meta description: entre 50 y 160 caracteres. */
      descripcion: z.string().min(50).max(160),
      tipo: z.array(z.enum(['movil', 'web', 'ia', 'clientes', 'herramientas'])).min(1),
      estado: z.enum(['live', 'beta', 'diseno', 'entregado']),
      anio: z.string(),
      rol: z.string(),
      stack: z.array(z.string()).min(1),
      herramientasIA: z.array(z.string()).default([]),
      enlaces: z.array(z.object({ etiqueta: z.string(), url: z.url() })).default([]),
      /** Imagen para la lista de proyectos y para compartir en redes. */
      portada: image(),
      portadaAlt: z.string().min(10),
      /** Medio principal del caso: un clip de pantalla o un trío de pantallas de teléfono. */
      clip: video.optional(),
      telefonos: z.array(z.object({ imagen: image(), alt: z.string().min(10) })).max(3).default([]),
      problema: z.string(),
      solucion: z.string(),
      datos: z.array(z.object({ valor: z.string(), etiqueta: z.string() })).default([]),
      galeria: z.array(z.object({
        imagen: image(),
        alt: z.string().min(10),
        pie: z.string().optional(),
        formato: z.enum(['telefono', 'pantalla']).default('pantalla'),
      })).default([]),
      demo: video.extend({ titulo: z.string() }).optional(),
      arquitectura: z.array(z.object({ tipo: z.string(), nombre: z.string(), detalle: z.string() })).default([]),
      /** Si el proyecto es una app publicada en tiendas (datos estructurados MobileApplication). */
      app: z.object({ categoria: z.string(), sistemas: z.string() }).optional(),
      ia: z.object({
        hizo: z.array(z.string()).min(1),
        decidi: z.array(z.string()).min(1),
        verifique: z.array(z.string()).min(1),
      }),
    });
  },
});

export const collections = { proyectos };
