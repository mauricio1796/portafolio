// Un solo dominio para el sitio (canonical, sitemap y hreflang usan mauriciomosquera.com).
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.hostname = 'mauriciomosquera.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  },
};
