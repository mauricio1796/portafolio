---
titulo: Estudio de métricas y contenido de FinancyAI
tituloSeo: "Estudio de métricas con agentes de IA"
slug: agencia-financyai
idioma: es
orden: 2
resumen: Un tablero donde cuatro agentes de IA dirigen, producen, investigan y miden el contenido de FinancyAI en TikTok e Instagram. Las métricas de cada video deciden qué se publica después.
descripcion: "Caso de estudio: tablero de métricas y producción de contenido con cuatro agentes de Claude para FinancyAI en TikTok e Instagram, con aprobación humana."
tipo: [ia, herramientas]
estado: live
anio: "2026"
rol: Diseño, desarrollo y operación diaria
stack: [React 19, TypeScript, Vite, Tailwind 4, Motion, Cloudflare Workers]
herramientasIA: [Claude Code, Subagentes, Metricool]
portada: ../../../assets/proyectos/agencia/tablero-poster.jpg
portadaAlt: Tablero de la agencia con el video del día, su estado de producción y el panel de métricas por video.
clip:
  src: /video/agencia/tablero
  poster: ../../../assets/proyectos/agencia/tablero-poster.jpg
  ancho: 1280
  alto: 800
  alt: "Recorrido por el tablero: video del día, métricas por video, estudio de video con los agentes, calendario y tendencias."
problema: "Publicar un video al día en dos redes, solo y con 30 a 60 minutos diarios, es imposible de sostener si las cifras, las ideas, las tendencias y la producción viven repartidas en carpetas, chats y en la cabeza. Sin medir, tampoco se sabe qué funciona."
solucion: "Un tablero local que reúne todo en una pantalla: el video del día y su estado (idea, guion, render, listo, publicado), las métricas de cada video contra la meta de la etapa, el estudio donde se le encarga trabajo a los agentes, el calendario de los próximos siete días y las tendencias del momento en Colombia. Los agentes producen y analizan; la persona aprueba lo que sale."
datos:
  - { valor: "4", etiqueta: "Agentes: dirección de marketing, edición de video, tendencias y métricas" }
  - { valor: "1 al día", etiqueta: "Video corto para TikTok e Instagram, en una campaña de 30 días" }
  - { valor: "4 specs", etiqueta: "Cada trabajo nace de una especificación aprobada" }
  - { valor: "0", etiqueta: "Publicaciones sin el «sí» humano" }
galeria:
  - { imagen: ../../../assets/proyectos/agencia/tablero-metricas.jpg, alt: "Panel de métricas: vistas por video frente a la meta de 1.000, tiempo promedio de visualización y seguidores por red.", pie: "El estudio de métricas: cada video se compara con la meta de la etapa." }
  - { imagen: ../../../assets/proyectos/agencia/tablero-estudio.jpg, alt: "Estudio de video con el encargo a un agente, su salida en vivo, la vista previa del video y la lista de agentes.", pie: "Se le encarga trabajo a un agente y se ve su salida en vivo." }
  - { imagen: ../../../assets/proyectos/agencia/tablero-calendario.jpg, alt: "Calendario de los próximos siete días y tendencias del momento con su fuente.", pie: "Calendario con la regla 4+1 y tendencias con fuente y fecha." }
  - { imagen: ../../../assets/proyectos/agencia/tablero-inicio.jpg, alt: "Vista completa del tablero con el video del día y las métricas.", pie: "Todo el día en una pantalla." }
arquitectura:
  - { tipo: Interfaz, nombre: Tablero local, detalle: "React 19 con Tailwind 4 y Motion. Diseño oscuro tipo bento, cifras tabulares y movimiento corto." }
  - { tipo: Agentes, nombre: La agencia, detalle: "Cuatro subagentes de Claude con roles fijos, lanzados desde el tablero con salida en vivo." }
  - { tipo: Método, nombre: Specs y constitución, detalle: "Reglas de marca que nadie rompe y una spec, un plan y tareas por cada trabajo." }
  - { tipo: Métricas, nombre: Analista, detalle: "Lee las cifras de TikTok e Instagram con Metricool en modo solo lectura y escribe el análisis." }
  - { tipo: Publicación, nombre: Programación, detalle: "Programa TikTok y deja el Reel y la historia en cola para salir a la hora, aunque el equipo esté apagado." }
  - { tipo: Datos, nombre: Archivos JSON, detalle: "Lo que pinta el tablero lo escriben los agentes en archivos versionados." }
ia:
  hizo:
    - El director decide qué sale cada día y escribe la spec del video.
    - El editor arma el video corto con escenas, voces, música y subtítulos.
    - El investigador busca temas, ganchos y sonidos del momento con su fuente.
    - El analista lee vistas, retención, seguidores y clics, y dice qué formato gana.
  decidi:
    - La estrategia de la campaña, la meta de cada etapa y la regla de cuatro formatos que funcionan más uno de prueba.
    - Que los agentes nunca publiquen solos ni tengan herramientas de publicación en su lista de permisos.
    - Qué métricas importan en esta etapa (vistas, tiempo de visualización y seguidores) y cuáles todavía no.
  verifique:
    - Las cifras del tablero coinciden con las de cada red el día de la medición.
    - Modo «solo probar» para programar sin publicar antes de usarlo de verdad.
    - Cada encargo deja registro de qué hizo el agente y qué falta.
---

## El estudio de métricas

La parte central del tablero es el panel de métricas. Para cada video muestra las vistas en TikTok e Instagram contra la meta de la etapa (pasar de 1.000 vistas), el tiempo promedio de visualización contra la meta de 5 segundos y la evolución de seguidores. Un bloque aparte reúne los clics a los enlaces cortos del sitio y las descargas por campaña.

Las cifras las escribe el agente analista después de leerlas, y lo que no se pudo medir aparece como «sin medir» en lugar de inventarse. Así cada decisión sobre el siguiente video se toma con datos, no con intuición.

## Retos técnicos

### Agentes con salida en vivo

El tablero lanza al agente elegido con el encargo y transmite su salida mientras trabaja. Solo corre un trabajo a la vez, se puede cancelar, y los permisos del agente se limitan a leer y escribir el proyecto.

### Programar sin estar presente

Las redes piden el video en una dirección pública y a una hora exacta. Una pieza en la nube guarda el video unos días y lo publica a la hora, de modo que el contenido sale aunque el computador esté apagado.

## Resultados

- La campaña de 30 días corre desde el tablero, con un video diario y su seguimiento.
- Las métricas de cada video quedan registradas y comparadas con la meta.
- Producir, programar y medir pasó de varias herramientas a una sola pantalla.

## Aprendizajes

Un agente útil necesita lo mismo que una persona en un equipo: un rol claro, reglas que no puede romper y alguien que apruebe. Medir desde el primer video, aunque las cifras sean pequeñas, es lo que permite mejorar el siguiente.
