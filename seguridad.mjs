// Fuente única de la política de seguridad del sitio (mismo enfoque que el sitio de FinancyAI).
// - astro.config.mjs la escribe en dist/_headers (Cloudflare la lee tal cual).
// - Base.astro repite la CSP en un <meta> por si el sitio se sirve sin cabeceras.
// - scripts/servir.mjs la aplica al previsualizar, para probar exactamente lo que se publica.

// Todo es propio: sin CDNs, sin fuentes externas, sin scripts de terceros.
const CSP_COMUN = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "worker-src 'none'",
  "frame-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "require-trusted-types-for 'script'",
  "trusted-types 'none'",
  'upgrade-insecure-requests',
];

/** CSP para el <meta> (frame-ancestors no funciona ahí; va solo en la cabecera). */
export const CSP_META = CSP_COMUN.join('; ');
/** CSP completa para la cabecera HTTP. */
export const CSP = [...CSP_COMUN, "frame-ancestors 'none'"].join('; ');

export const PERMISSIONS_POLICY = [
  'camera=()', 'microphone=()', 'geolocation=()', 'payment=()', 'usb=()', 'serial=()', 'bluetooth=()', 'hid=()',
  'midi=()', 'accelerometer=()', 'gyroscope=()', 'magnetometer=()', 'display-capture=()',
  'browsing-topics=()', 'fullscreen=(self)',
].join(', ');

/** Cabeceras para todas las respuestas. */
export const CABECERAS = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': PERMISSIONS_POLICY,
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Permitted-Cross-Domain-Policies': 'none',
};

/** Reglas por ruta, en el formato de _headers. */
export const REGLAS = [
  { ruta: '/*', cabeceras: CABECERAS },
  { ruta: '/_astro/*', cabeceras: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
  { ruta: '/video/*', cabeceras: { 'Cache-Control': 'public, max-age=604800' } },
  { ruta: '/og/*', cabeceras: { 'Cross-Origin-Resource-Policy': 'cross-origin', 'Cache-Control': 'public, max-age=604800' } },
  { ruta: '/cv/*', cabeceras: { 'Cache-Control': 'public, max-age=86400' } },
];

/** La raíz lleva al idioma principal. */
export const REDIRECCIONES = [
  ['/', '/es/', 302],
];

export function archivoHeaders() {
  return REGLAS.map(r =>
    [r.ruta, ...Object.entries(r.cabeceras).map(([k, v]) => `  ${k}: ${v}`)].join('\n'),
  ).join('\n\n') + '\n';
}

export function archivoRedirects() {
  return REDIRECCIONES.map(([de, a, c]) => `${de} ${a} ${c}`).join('\n') + '\n';
}
