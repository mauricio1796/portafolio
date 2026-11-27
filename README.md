# Portafolio · Mauricio Mosquera

Portafolio bilingüe (español e inglés) de un desarrollador de aplicaciones con IA: casos de estudio con video y capturas de cada proyecto funcionando, el proceso de trabajo con IA y servicios.

Sitio estático en **Astro 7**, sin scripts de terceros ni rastreadores, con política de seguridad estricta (CSP) y pruebas automáticas.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias (Node 22.22 o superior) |
| `npm run dev` | Servidor de desarrollo en http://localhost:4321 |
| `npm run build` | Compila el sitio en `dist/` |
| `npm run preview` | Sirve `dist/` con las mismas cabeceras que en producción (puerto 4322 o `PORT`) |
| `npm test` | Prueba el sitio compilado: SEO, idiomas, seguridad, accesibilidad, enlaces, medios y que no se publique información interna |
| `npm run check` | Revisión de tipos |

`SITE_URL` define la dirección pública (canonical, sitemap, hreflang y Open Graph): `SITE_URL=https://tu-dominio npm run build`.

## Estructura

- `src/content/proyectos/<idioma>/<proyecto>.md`: un caso de estudio por proyecto e idioma. El frontmatter alimenta las piezas fijas (medios, cifras, arquitectura, cómo se usó la IA); el cuerpo cuenta retos, resultados y aprendizajes. El esquema está en `src/content.config.ts`.
- `src/views/`: cada página, escrita una vez para los dos idiomas. `src/pages/es` y `src/pages/en` solo eligen el idioma.
- `src/i18n/`: rutas equivalentes entre idiomas y textos compartidos.
- `src/data/`: perfil, proceso y servicios.
- `src/styles/global.css`: sistema visual (colores en OKLCH, tipografía, espaciado).
- `seguridad.mjs`: fuente única de la CSP y las cabeceras.

## Medios

Los videos y capturas se producen con scripts reproducibles:

- `scripts/medios/capturar.mjs`: abre cada proyecto en local con Playwright, sigue un recorrido guionizado, graba la pantalla fotograma a fotograma y publica el clip (MP4 + WebM), su póster y las capturas.
- `scripts/medios/comprimir.mjs`: prepara medios que ya existían y arma el reel de la portada.
- `scripts/og.mjs`: imágenes para redes sociales.

Las grabaciones usan datos de demostración; las de InsightLab corren sobre una base de datos aparte creada solo para eso. Lo crudo queda en `medios-crudos/`, que no se versiona.

## Publicación

En vivo en **https://mauriciomosquera.com**, en Cloudflare (Worker con archivos estáticos), con la misma configuración del sitio de FinancyAI:

- `wrangler.jsonc`: el sitio, en el dominio raíz.
- `redireccion-www/`: `www.mauriciomosquera.com` → `mauriciomosquera.com` (301).
- En la zona de Cloudflare: "Usar siempre HTTPS" activado y la medición de usuarios reales (RUM) desactivada, para que no se inyecte ningún script de terceros.

```powershell
npm run publicar
```

Compila, corre las pruebas y publica el sitio y la redirección.

## SEO

- Títulos y descripciones únicos por página e idioma, canonical, hreflang (es-CO, en y x-default) en las páginas y en el sitemap.
- Sitemap con fecha de última modificación por página, `robots.txt` y `llms.txt` para buscadores con IA.
- Datos estructurados: `Person`, `WebSite`, tipo de página (`ProfilePage`, `AboutPage`, `CollectionPage`, `ContactPage`, `ItemPage`), `BreadcrumbList`, `Service`, `MobileApplication` para FinancyAI y `VideoObject` en los casos con video.
- Imagen para redes por página, íconos y manifiesto.
- `npm test` revisa todo lo anterior antes de publicar.
