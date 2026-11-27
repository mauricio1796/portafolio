---
titulo: InsightLab AI
tituloSeo: "InsightLab AI: encuestas simuladas con IA"
slug: insightlab-ai
idioma: es
orden: 4
resumen: Laboratorio de investigación que diseña encuestas, simula respuestas con poblaciones sintéticas de IA, recoge respuestas reales desde el celular y genera estadísticas e informes reproducibles.
descripcion: "Caso de estudio de InsightLab AI: encuestas simuladas con IA, estadística reproducible e informes, con FastAPI, Next.js, Celery y PostgreSQL."
tipo: [ia, web]
estado: entregado
anio: "2026"
rol: Diseño y desarrollo full stack
stack: [Next.js 16, React 19, TypeScript, FastAPI, SQLAlchemy, Celery, PostgreSQL, Pandas, SciPy, ReportLab]
herramientasIA: [Claude API, OpenAI, Claude Code]
portada: ../../../assets/proyectos/insightlab-ai/resultados.jpg
portadaAlt: Resultados de InsightLab AI con gráficas de barras y tablas de frecuencias por pregunta.
clip:
  src: /video/insightlab-ai/flujo
  poster: ../../../assets/proyectos/insightlab-ai/flujo-poster.jpg
  ancho: 1280
  alto: 800
  alt: "Recorrido por un estudio de ejemplo: resumen, editor de encuestas, vista previa, simulación, resultados e informes."
problema: "Antes de invertir en una encuesta con personas reales hay que saber si las preguntas funcionan y qué resultados esperar. Hacerlo a mano es lento, y las herramientas de encuestas no permiten probar un estudio con poblaciones hipotéticas ni separar con rigor lo simulado de lo real."
solucion: "Una plataforma privada para todo el ciclo: se diseña la encuesta, se genera una población sintética reproducible, se simulan las respuestas con Claude u OpenAI y se analizan con estadística clásica. Cuando el estudio está listo, se recogen respuestas de personas reales por enlace o QR, y los informes comparan ambos mundos sin mezclarlos."
datos:
  - { valor: "217", etiqueta: "Pruebas automatizadas del backend" }
  - { valor: "385 ms", etiqueta: "Mediana con 100 usuarios simultáneos en prueba de carga" }
  - { valor: "18", etiqueta: "Secciones del informe PDF, además de Excel, CSV y JSON" }
  - { valor: "9", etiqueta: "Tipos de pregunta con lógica de saltos y versiones" }
galeria:
  - { imagen: ../../../assets/proyectos/insightlab-ai/encuesta.jpg, alt: "Editor de encuestas con lista de preguntas, enunciado, variable estadística y lógica condicional.", pie: "Editor con lógica de saltos, versiones y aprobación humana obligatoria." }
  - { imagen: ../../../assets/proyectos/insightlab-ai/resultados.jpg, alt: "Resultados por pregunta con gráficas y tablas de frecuencias.", pie: "Resultados calculados con Pandas y SciPy: la IA no calcula cifras." }
  - { imagen: ../../../assets/proyectos/insightlab-ai/simulacion.jpg, alt: "Detalle de una simulación con su progreso, participantes, costo y estado de cada respuesta.", pie: "Simulación con estimación de costo y reanudación sin pérdidas." }
  - { imagen: ../../../assets/proyectos/insightlab-ai/informes.jpg, alt: "Generador de informes en PDF, Excel, CSV y JSON con los archivos generados.", pie: "Informes listos para compartir." }
arquitectura:
  - { tipo: Cliente, nombre: Frontend, detalle: "Next.js 16 con React 19, componentes accesibles y gráficas. El navegador solo habla con Next." }
  - { tipo: Servidor, nombre: API, detalle: "FastAPI con SQLAlchemy y migraciones con Alembic." }
  - { tipo: Trabajo pesado, nombre: Worker, detalle: "Celery ejecuta las simulaciones en segundo plano; se pueden cancelar y reanudar." }
  - { tipo: IA, nombre: Proveedores, detalle: "Claude, OpenAI o un proveedor de prueba sin costo, con presupuesto por simulación." }
  - { tipo: Datos, nombre: PostgreSQL, detalle: "Estudios aislados entre sí; datos simulados y reales siempre separados." }
  - { tipo: Análisis, nombre: Estadística e informes, detalle: "Pandas, NumPy y SciPy para el análisis; ReportLab y openpyxl para los informes." }
ia:
  hizo:
    - Dentro del producto, simula a cada participante sintético según su perfil y ayuda a redactar encuestas.
    - En el desarrollo, escribió la mayor parte del código del backend y del frontend a partir de especificaciones.
    - Generó pruebas, incluida la prueba de humo de punta a punta.
  decidi:
    - Que la IA nunca calcule estadísticas; todos los números salen de código determinista.
    - Separar de forma estricta lo simulado de lo real y etiquetarlo en cada informe.
    - Aprobación humana obligatoria de cada encuesta y estimación de costo antes de simular.
    - Poblaciones reproducibles a partir de una semilla.
  verifique:
    - 217 pruebas del backend y pruebas de punta a punta con Playwright.
    - Una prueba de humo que interrumpe el worker en plena simulación y comprueba que reanuda sin perder ni duplicar respuestas.
    - Una prueba de carga con 100 usuarios simultáneos.
---

## Retos técnicos

### Simular sin engañarse

Las respuestas generadas por IA pueden parecer datos reales, y eso es peligroso. La plataforma marca cada resultado sintético, advierte que los valores p y los intervalos no representan una población real y nunca mezcla respuestas simuladas con las de personas.

### Simulaciones largas que sobreviven a fallos

Una simulación de cientos de participantes puede tardar minutos. Se ejecuta en un worker aparte con un registro de cada trabajo, de modo que si el proceso se cae se detecta y se reanuda exactamente donde quedó, sin perder ni repetir respuestas.

### Costos bajo control

Antes de simular, la plataforma estima el costo según el modelo y el tamaño de la población, y respeta un presupuesto máximo. El proveedor de prueba permite comprobar todo el flujo sin gastar.

## Resultados

- Plataforma **entregada en noviembre de 2026**, con el ciclo completo de investigación.
- **217 pruebas** en el backend y una prueba de carga con mediana de 385 ms.
- Informes de **18 secciones** con metodología y limitaciones explícitas.

*El video y las capturas usan un estudio ficticio con el proveedor de prueba, en una base de datos de demostración.*

## Aprendizajes

Cuando la IA genera datos, el valor del producto está en la honestidad del sistema: qué se etiqueta, qué se separa y qué nunca se le pide al modelo. Diseñar esos límites fue más importante que cualquier prompt.
