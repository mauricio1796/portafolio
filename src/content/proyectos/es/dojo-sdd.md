---
titulo: Dojo SDD
tituloSeo: "Dojo SDD: aprender desarrollo con Claude Code"
slug: dojo-sdd
idioma: es
orden: 3
resumen: Un entorno dentro de Claude Code para pasar de junior a senior resolviendo tickets reales con desarrollo guiado por especificaciones, con tutor, evaluadores y un panel en vivo.
descripcion: "Caso de estudio de Dojo SDD: skills, subagentes y hooks de Claude Code que enseñan desarrollo guiado por especificaciones con retos realistas."
tipo: [ia, herramientas]
estado: beta
anio: "2026"
rol: Diseño del método, desarrollo y contenido
stack: [Claude Code, Python 3.12, Pytest, JavaScript, HTML y CSS]
herramientasIA: [Claude Code, Skills, Subagentes, Hooks]
portada: ../../../assets/proyectos/dojo-sdd/panel-poster.jpg
portadaAlt: Panel de Dojo SDD con el rango, la experiencia, el reto activo y las fases del flujo.
clip:
  src: /video/dojo-sdd/panel
  poster: ../../../assets/proyectos/dojo-sdd/panel-poster.jpg
  ancho: 1280
  alto: 800
  alt: "Recorrido por el panel en vivo de Dojo SDD: inicio, ruta de retos, competencias y bitácora."
problema: "Con la IA cualquiera genera código, pero eso no enseña a trabajar en un equipo real: entender código ajeno, especificar antes de construir, probar y defender decisiones en una revisión. Los cursos tradicionales tampoco enseñan a dirigir a una IA con método."
solucion: "Un dojo que vive dentro de Claude Code. Cada reto es un ticket realista sobre un proyecto que crece de consola a web. Claude actúa como tutor: aplica el método de desarrollo guiado por especificaciones, impide saltarse pasos, da pistas con costo y evalúa diez competencias con evidencia. Un panel local muestra el avance en vivo."
datos:
  - { valor: "16", etiqueta: "Comandos propios (skills) para cada fase del flujo" }
  - { valor: "4", etiqueta: "Subagentes: evaluador, revisor senior, QA y revisor de specs" }
  - { valor: "9", etiqueta: "Retos de los niveles 0 y 1, con jefe de nivel" }
  - { valor: "82", etiqueta: "Pruebas automatizadas del dojo y del proyecto práctico" }
galeria:
  - { imagen: ../../../assets/proyectos/dojo-sdd/panel-ruta.jpg, alt: "Ruta de retos por niveles con su estado y competencias.", pie: "Ruta de retos: de arranque a junior, con los siguientes niveles en camino." }
  - { imagen: ../../../assets/proyectos/dojo-sdd/panel-competencias.jpg, alt: "Radar de competencias con nivel y evidencias por cada una.", pie: "Diez competencias evaluadas con evidencia, no por intuición." }
  - { imagen: ../../../assets/proyectos/dojo-sdd/panel-inicio.jpg, alt: "Inicio del panel con el reto activo, la fase actual y los comandos de git del momento.", pie: "El panel se actualiza solo mientras se trabaja en Claude Code." }
arquitectura:
  - { tipo: Tutor, nombre: Claude Code, detalle: "Estilo de salida propio de tutor y línea de estado con reto, fase, rango y experiencia." }
  - { tipo: Flujo, nombre: Skills, detalle: "Comandos para especificar, aclarar, planear, dividir en tareas, implementar con pruebas primero y validar." }
  - { tipo: Evaluación, nombre: Subagentes, detalle: "Solo leen: evalúan con evidencia, revisan como senior y hacen QA de la especificación." }
  - { tipo: Método, nombre: Hooks, detalle: "Guardianes que hacen cumplir las fases del método y registran pruebas, commits y avances." }
  - { tipo: Interfaz, nombre: Panel local, detalle: "Servidor en Python y JavaScript sin dependencias: ruta, competencias, retroalimentación y bitácora." }
  - { tipo: Práctica, nombre: Proyecto agenda-citas, detalle: "Un producto que crece de consola a web, con su propia batería de pruebas." }
ia:
  hizo:
    - Generó buena parte de los comandos, los hooks y el panel a partir de un diseño escrito.
    - Redactó borradores de los retos, que luego ajusté para que fueran realistas y evaluables.
    - Escribió pruebas para el propio dojo, incluidas las de los guardianes del método.
  decidi:
    - El método y sus fases, inspirado en el curso de SDD de MoureDev, CS50, CodeCrafters y Exercism.
    - Que en modo práctica Claude nunca escriba la solución, y cómo detectarlo.
    - Las diez competencias, la escala de rangos y el costo de cada pista.
  verifique:
    - 82 pruebas automatizadas con Pytest.
    - Recorrí los retos completos en los tres modos (practicar, dirigir y revisar).
    - Los subagentes evaluadores no pueden editar archivos; solo leen y justifican.
---

## Retos técnicos

### Un tutor que no hace la tarea

El reto más interesante fue lograr que una IA enseñe sin resolver. En modo práctica, un guardián revisa cada acción antes de ejecutarse y otro, al final de cada respuesta, detecta si se coló código de la solución. El tutor puede explicar, preguntar y dar pistas graduadas, pero el código lo escribe la persona.

### Evaluar con evidencia

Una nota sin evidencia no sirve. El evaluador revisa el historial de pruebas, los commits y la especificación, y justifica cada puntaje por competencia. Así el progreso refleja lo que realmente se hizo.

### Tres formas de practicar

El mismo reto se puede hacer programando, dirigiendo a Claude con aprobaciones en cada fase o revisando un pull request como lo haría alguien senior. Cada modo cambia qué permiten los guardianes.

## Resultados

- **9 retos** jugables en los niveles 0 y 1, con los siguientes niveles en preparación.
- Un panel en vivo que convierte el trabajo en Claude Code en progreso visible.
- Es la base de mi propio proceso de trabajo con IA, el mismo que aplico en proyectos para clientes.

## Aprendizajes

Construir herramientas para la IA enseña tanto como construir con IA. Diseñar guardianes, permisos y evaluaciones me obligó a pensar qué partes del trabajo deben seguir siendo humanas, y esa respuesta es la que hoy uso para trabajar más rápido sin perder control.
