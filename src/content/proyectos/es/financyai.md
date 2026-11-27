---
titulo: FinancyAI
tituloSeo: "FinancyAI: app de finanzas personales con IA"
slug: financyai
idioma: es
orden: 1
destacado: true
resumen: App de finanzas personales con Finn, un asistente de IA que anota gastos por voz, chat o foto del recibo. Publicada en App Store y Google Play.
descripcion: "Caso de estudio de FinancyAI: app móvil de finanzas con un asistente de IA, publicada en App Store y Google Play. Diseño, arquitectura y uso de IA."
tipo: [movil, ia]
app: { categoria: FinanceApplication, sistemas: "Android, iOS" }
estado: live
anio: "2025 · 2026"
rol: Producto, diseño, desarrollo móvil y backend, publicación
stack: [React Native, Expo, TypeScript, Kotlin, Swift, Supabase, PostgreSQL, Cloudflare, Next.js, Astro]
herramientasIA: [Claude API, Whisper, Claude Code]
enlaces:
  - { etiqueta: App Store, url: "https://apps.apple.com/co/app/id6831830568" }
  - { etiqueta: Google Play, url: "https://play.google.com/store/apps/details?id=com.financyai.finanzaspersonales" }
  - { etiqueta: Sitio web, url: "https://financyai.net/" }
portada: ../../../assets/proyectos/financyai/heroe-poster.jpg
portadaAlt: FinancyAI en un teléfono con el saldo disponible del mes y la gráfica de gastos.
telefonos:
  - { imagen: ../../../assets/proyectos/financyai/app/finn-chat.webp, alt: "Chat con Finn: responde cuánto se ha gastado en el mes y si alcanza para una meta." }
  - { imagen: ../../../assets/proyectos/financyai/app/inicio.webp, alt: "Inicio de FinancyAI: dinero disponible del mes, accesos rápidos y movimientos detectados por Finn." }
  - { imagen: ../../../assets/proyectos/financyai/app/registro.webp, alt: "Registro de un gasto con monto, categoría, medio de pago y nota." }
problema: "Las apps de finanzas personales piden disciplina: anotar cada gasto a mano, entender gráficas y categorías. La mayoría de jóvenes en Colombia las abandona en pocas semanas, y las que se conectan al banco piden un acceso que mucha gente no quiere dar."
solucion: "Una app donde el registro cuesta casi cero: le dices a Finn «gasté 18 lucas en almuerzo» y queda anotado, en su categoría y descontado del presupuesto. También entiende fotos de recibos, mensajes del banco y la voz, sin pedir acceso a cuentas bancarias. Finn además explica el mes, avisa antes de pasarse y ayuda a ahorrar para metas concretas."
datos:
  - { valor: "2 tiendas", etiqueta: "Publicada en App Store y Google Play" }
  - { valor: "30", etiqueta: "Cuentas creadas en las primeras semanas" }
  - { valor: "7.560", etiqueta: "Páginas vistas en financyai.net en los últimos 30 días" }
  - { valor: "117", etiqueta: "Alertas proactivas enviadas por Finn" }
  - { valor: "139", etiqueta: "Movimientos registrados por los usuarios" }
  - { valor: "54", etiqueta: "Archivos de pruebas automatizadas" }
  - { valor: "0 %", etiqueta: "Errores de servidor en el sitio web en 30 días" }
demo:
  src: /video/financyai/demo-registro
  poster: ../../../assets/proyectos/financyai/demo-registro-poster.jpg
  ancho: 720
  alto: 1280
  alt: "Video con subtítulos: las cinco formas de registrar un gasto en FinancyAI."
  titulo: "Las cinco formas de registrar un gasto: voz, chat con Finn, foto del recibo, mensaje del banco y a mano. Interfaz real con datos de ejemplo."
galeria:
  - { imagen: ../../../assets/proyectos/financyai/app/estadisticas.webp, alt: "Estadísticas del mes con el diagnóstico de Finn y el cierre estimado.", formato: telefono, pie: "Finn explica el mes en lenguaje simple." }
  - { imagen: ../../../assets/proyectos/financyai/app/metas.webp, alt: "Metas de ahorro con progreso, aporte semanal sugerido y fondo de emergencia.", formato: telefono, pie: "Metas con aportes sugeridos." }
  - { imagen: ../../../assets/proyectos/financyai/app/automatico.webp, alt: "Registro automático: pega el mensaje del banco y Finn lo convierte en un gasto.", formato: telefono, pie: "Registro desde el mensaje del banco." }
  - { imagen: ../../../assets/proyectos/financyai/app/gamificacion.webp, alt: "Niveles, experiencia y rachas para crear el hábito de registrar.", formato: telefono, pie: "Niveles y rachas para crear hábito." }
  - { imagen: ../../../assets/proyectos/financyai/sitio-inicio.jpg, alt: "Página de inicio del sitio web de FinancyAI.", pie: "Sitio web en Astro: rápido, accesible y con centro de ayuda." }
  - { imagen: ../../../assets/proyectos/financyai/app/deudas.webp, alt: "Plan para salir de deudas con los métodos avalancha y bola de nieve.", formato: telefono, pie: "Plan de deudas." }
  - { imagen: ../../../assets/proyectos/financyai/app/resumen-semanal.webp, alt: "Resumen semanal con total gastado, promedio diario y categorías principales.", formato: telefono, pie: "Resumen de la semana." }
arquitectura:
  - { tipo: Cliente, nombre: App móvil, detalle: "React Native con Expo y TypeScript. Módulos nativos en Kotlin y Swift, y widget para iOS." }
  - { tipo: Servidor, nombre: Capa serverless, detalle: "En Cloudflare. Conecta la app con los modelos de IA y aplica las reglas de uso de cada plan." }
  - { tipo: IA, nombre: Finn, detalle: "Claude con herramientas para registrar, consultar y planear; Whisper para entender la voz." }
  - { tipo: Datos, nombre: Supabase, detalle: "PostgreSQL con acceso restringido a los datos de cada persona." }
  - { tipo: Operación, nombre: Panel de administración, detalle: "Next.js con métricas de uso, compras y soporte." }
  - { tipo: Marketing, nombre: Sitio web, detalle: "Astro estático con centro de ayuda, blog y páginas legales." }
ia:
  hizo:
    - Escribió buena parte del código de pantallas, servicios y pruebas a partir de especificaciones cortas.
    - Propuso migraciones de base de datos y ayudó a depurar errores de compilación nativa en Android e iOS.
    - Generó borradores de textos de ayuda, guías y videos de marketing que luego revisé.
  decidi:
    - "El producto: para quién es, el tono colombiano de Finn y qué puede y qué no puede hacer."
    - La arquitectura, los proveedores y el modelo de IA para cada tarea, pensando en costo y velocidad.
    - "La privacidad desde el diseño: datos mínimos, consentimiento explícito para la IA y cero acceso a cuentas bancarias."
    - El modelo freemium, los precios y qué funciones son Premium.
  verifique:
    - 54 archivos de pruebas automatizadas, incluidas pruebas de permisos sobre los datos.
    - Pruebas en teléfonos Android y iPhone reales antes de cada versión.
    - Revisión de Apple y Google para publicar, con compras dentro de la app.
    - Auditorías de Lighthouse en cada página del sitio web.
---

## Retos técnicos

### Que Finn entendiera cómo habla la gente

Nadie escribe «gasto de 18.000 pesos en la categoría alimentación». La gente dice «18 lucas en almuerzo», «me cayó la quincena» o «un palo para el arriendo». Finn interpreta ese español colombiano, propone el registro y pide confirmación antes de guardarlo, así el usuario siempre tiene la última palabra.

### Registrar gastos sin conectarse al banco

Conectar la app al banco era la vía fácil, pero mucha gente no quiere dar ese acceso. La alternativa fue leer lo que el banco ya le envía a la persona: en Android, la app detecta la notificación o el SMS de la compra; en iPhone, un Atajo envía el mensaje a Finn con un toque. Esto exigió módulos nativos propios en Kotlin y Swift.

### Una IA útil que no se coma el presupuesto

Cada mensaje a un modelo de IA cuesta dinero. Usé un modelo rápido y económico para las tareas del día a día, herramientas bien delimitadas para que Finn actúe en pocas llamadas y reglas de uso distintas para el plan gratuito y el Premium.

### Publicar de verdad

Llegar a las tiendas significó resolver compras dentro de la app, políticas de privacidad, consentimiento según la Ley 1581 de Colombia, revisiones de Apple y Google, y un sitio web con centro de ayuda.

## Resultados

- Publicada en **App Store y Google Play**, con plan gratuito y Premium.
- **30 cuentas creadas** en las primeras semanas en tiendas, con **139 movimientos registrados** y **117 alertas proactivas** de Finn.
- Trabajo de grado de Tecnología en Desarrollo de Software, calificado como **excelente**.

### El sitio web en números

financyai.net es la puerta de entrada a la app. En los últimos 30 días, según Cloudflare:

- **7.560 páginas vistas** y **6.790 visitas**.
- **42.360 solicitudes** servidas con **0 % de errores de servidor**.
- **73 %** de las solicitudes respondidas desde la caché, cerca de quien visita.
- **100 en Lighthouse en escritorio** y entre 94 y 99 en móvil.

*Las cifras de la app vienen de la base de datos (solo conteos totales, sin datos de ninguna persona). Las del sitio se miden en el borde de Cloudflare e incluyen la visita de buscadores.*

## Aprendizajes

La IA acelera muchísimo la construcción, pero lo que hace que un producto llegue a producción son las decisiones alrededor: qué no construir, cómo cuidar los datos, cuánto cuesta cada mensaje y cómo comprobar que todo funciona. Si lo empezara de nuevo, mediría la retención desde el primer día para decidir funciones con datos y no con intuición.
