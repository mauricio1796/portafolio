---
titulo: La Casa el Barbero
tituloSeo: "La Casa el Barbero: web y SaaS para barberías"
slug: la-casa-el-barbero
idioma: es
orden: 5
resumen: Sitio web y SaaS de gestión para una barbería de Bogotá. La web atrae y convierte; el SaaS, en diseño, automatiza agenda, caja, pagos a barberos y recordatorios por WhatsApp.
descripcion: "Caso de estudio de La Casa el Barbero: sitio web para una barbería de Bogotá y el diseño de un SaaS de gestión con agenda, caja y WhatsApp."
tipo: [web, clientes]
estado: beta
anio: "2026"
rol: Producto, investigación, diseño y desarrollo
stack: [React 19, Vite, Tailwind CSS, Framer Motion, Supabase, WhatsApp Cloud API, PWA]
herramientasIA: [Claude Code]
enlaces:
  - { etiqueta: Ver sitio, url: "https://lacasaelbarbero1.netlify.app/" }
portada: ../../../assets/proyectos/la-casa-el-barbero/navaja-pantallas.jpg
portadaAlt: Resumen del dueño en el SaaS de La Casa el Barbero, con ingresos, ocupación por barbero y clientes para recuperar.
clip:
  src: /video/la-casa-el-barbero/landing
  poster: ../../../assets/proyectos/la-casa-el-barbero/landing-poster.jpg
  ancho: 1280
  alto: 800
  alt: "Recorrido por el sitio de La Casa el Barbero: portada animada, servicios, galería y sección de historia."
problema: "La barbería dependía de redes sociales y del voz a voz, y su operación vivía en cuadernos y chats: citas por WhatsApp contestadas a mano, caja en papel, pagos a barberos calculados al final del día y clientes que dejaban de volver sin que nadie lo notara. Los softwares del mercado cobran comisión por cliente nuevo, revenden WhatsApp caro o no entienden los pagos colombianos."
solucion: "Dos productos para el mismo negocio. Un sitio web con identidad clásica que lleva todo hacia reservar. Y un SaaS de gestión, con nombre provisional Navaja, que automatiza agenda, recordatorios, caja con pagos colombianos, liquidación transparente para cada barbero y recuperación de clientes, con un tablero de indicadores para el dueño. La meta: que el barbero solo corte."
datos:
  - { valor: "5 módulos", etiqueta: "En la primera versión del SaaS: agenda, caja, liquidación, clientes y tablero" }
  - { valor: "4", etiqueta: "Huecos del mercado que ningún software resuelve junto en Colombia" }
  - { valor: "50 %", etiqueta: "Meta de citas reservadas en línea en el piloto" }
  - { valor: "< 8 %", etiqueta: "Meta de citas perdidas (no-show) en el piloto" }
demo:
  src: /video/la-casa-el-barbero/sistema-navaja
  poster: ../../../assets/proyectos/la-casa-el-barbero/sistema-navaja-poster.jpg
  ancho: 1280
  alto: 800
  alt: "Recorrido por el sistema visual del SaaS: marca, paleta, componentes, resumen del dueño, agenda del día y personalización."
  titulo: "Recorrido por el sistema visual del SaaS: paleta, componentes y las pantallas que más se van a usar, con datos de ejemplo."
galeria:
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/navaja-pantallas.jpg, alt: "Resumen del dueño en el SaaS: ingresos del día, atenciones, ticket promedio, ocupación, no-show y reservas en línea, con gráfica de ingresos y ocupación por barbero.", pie: "Resumen del dueño: cada indicador con su referencia del sector." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/navaja-pantallas-2.jpg, alt: "Clientes para recuperar y agenda del día por barbero, con citas confirmadas y por confirmar.", pie: "Clientes en riesgo y agenda del día por barbero." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/navaja-personaliza.jpg, alt: "Ajustes de marca de cada barbería: logo, color y tipografía, con verificación automática de contraste.", pie: "Cada barbería pone su marca; el sistema cuida la legibilidad." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/navaja-color.jpg, alt: "Paleta del sistema visual Cuero con tres direcciones de color y sus tokens.", pie: "Sistema visual Cuero: colores validados para daltonismo." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/landing-servicios.jpg, alt: "Sección de servicios del sitio web con tarjetas verticales para cada corte y tratamiento.", pie: "El sitio web: servicios con precios a la vista." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/landing-movil-inicio.jpg, alt: "Portada del sitio web en el celular.", formato: telefono, pie: "Sitio pensado primero para el celular." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/landing-movil-servicios.jpg, alt: "Servicios del sitio web en la versión para celular.", formato: telefono }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/landing-galeria.jpg, alt: "Galería de trabajos del sitio web con imagen principal y carrusel.", pie: "Galería con carrusel." }
arquitectura:
  - { tipo: Cliente, nombre: App web instalable, detalle: "React 19 con Vite y Tailwind, el mismo stack del sitio. Funciona como app en el celular del barbero y en la tablet de recepción." }
  - { tipo: Datos, nombre: Multi-barbería, detalle: "Supabase con PostgreSQL. Cada barbería ve solo su información." }
  - { tipo: Mensajería, nombre: WhatsApp, detalle: "API oficial de Meta. Cada barbería conecta su mismo número y sigue chateando desde su celular." }
  - { tipo: Automatización, nombre: Motor de citas, detalle: "Cola de trabajos y tareas programadas dentro del backend: confirmaciones, recordatorios y recuperación de clientes." }
  - { tipo: Pagos, nombre: Caja colombiana, detalle: "Nequi, Daviplata, Bre-B, PSE, datáfono y efectivo en una sola caja." }
  - { tipo: Tablero, nombre: Indicadores, detalle: "Ingresos, ticket promedio, ocupación de silla, reservas en línea, no-show y retención." }
ia:
  hizo:
    - "Investigación de mercado con fuentes: tamaño del sector, competidores, precios, costos ocultos y referencias de la industria."
    - Borradores del alcance del MVP, de las automatizaciones y del sistema de diseño.
    - Maquetación del sitio web y del prototipo visual del SaaS.
  decidi:
    - "El posicionamiento: sin comisión por cliente nuevo, WhatsApp a costo real, pagos colombianos y liquidación transparente."
    - Que el motor de citas sea determinístico; la IA no inventa horarios y solo entrará después para preguntas abiertas.
    - El alcance de la primera versión, lo que queda para después y cómo medir el éxito del piloto.
  verifique:
    - Cada cifra de la investigación lleva su fuente y una advertencia cuando viene de un vendedor.
    - Contraste y colores de estado revisados para personas con daltonismo.
    - El sitio web probado en celulares de distintos tamaños.
---

## El sitio web

Un sitio que transmite la tradición del lugar, con negro, dorado y tipografía clásica, y que lleva todo hacia una sola acción: reservar una cita. Servicios con precio, galería, historia, testimonios y contacto, con animaciones que se sienten de barbería premium sin sacrificar la carga en el celular.

## El SaaS: de la investigación al diseño

### Lo que encontró la investigación

- El mercado colombiano es enorme, fragmentado y en su mayoría informal: casi todos son micronegocios.
- Los líderes regionales y los marketplaces globales cobran por todo aparte, o se quedan con un porcentaje del primer servicio de cada cliente nuevo; esa comisión es la queja número uno en sus reseñas.
- Un recordatorio por WhatsApp le cuesta a Meta unos 3 pesos; algunos competidores lo revenden a cerca de 200.
- Ningún software resuelve junto lo que más pesa en Colombia: la fila de clientes sin cita combinada con la agenda, los servicios a domicilio, la liquidación mixta de barberos (comisión, salario o arriendo de silla) y WhatsApp a costo real.
- El indicador central de una barbería no es captar, es **retener**: la mayoría de los clientes vuelve cada 2 a 5 semanas, y el sistema debe avisar cuando alguien rompe su ritmo.

### Automatización total

La regla de diseño es que la barbería no tenga tareas: el cliente reserva, confirma, cambia o cancela por WhatsApp sin que nadie conteste, y el barbero solo confirma con un toque cuando le pagan en efectivo. Las reservas dentro del chat usan formularios nativos de WhatsApp con las horas libres en vivo.

### Hoja de ruta y piloto

Fundaciones, agenda, caja, liquidación, clientes y tablero, en ese orden, y luego un **piloto de dos meses en La Casa el Barbero** con metas claras: la mitad de las citas reservadas en línea, menos de 8 % de citas perdidas, cierre de caja en menos de 10 minutos y liquidaciones sin reclamos.

*El SaaS está en diseño: existe como investigación, especificación y sistema visual con datos de ejemplo. Todavía no es un producto lanzado.*

## Aprendizajes

Trabajar con un negocio real cambia la pregunta. No es "qué página web necesita", sino "qué le quita tiempo cada día". La web atrae clientes; el software es lo que le devuelve las horas al dueño.
