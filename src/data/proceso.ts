import type { Idioma } from '../i18n/rutas';

export interface Paso { titulo: string; ia: string; yo: string; detalle?: string }

// El proceso con IA: qué hace la IA y qué decide la persona en cada etapa.
const PASOS: Record<Idioma, Paso[]> = {
  es: [
    {
      titulo: 'Especificar antes de programar',
      ia: 'Hace preguntas incómodas, encuentra huecos y casos borde en la especificación.',
      yo: 'Defino el problema, para quién es, los criterios de aceptación y lo que queda fuera.',
      detalle: 'Cada funcionalidad empieza con una spec corta y aprobada. Es la diferencia entre "programar con IA" y que la IA improvise.',
    },
    {
      titulo: 'Planear la arquitectura',
      ia: 'Propone alternativas, estima esfuerzo y señala riesgos de cada opción.',
      yo: 'Elijo el stack, los límites de costo y latencia, y cómo se protegen los datos.',
      detalle: 'Las decisiones quedan escritas en el repositorio, así cualquier persona (o agente) entiende por qué el sistema es como es.',
    },
    {
      titulo: 'Construir con pruebas primero',
      ia: 'Escribe código y pruebas en tareas pequeñas, una a la vez.',
      yo: 'Reviso cada cambio, corrijo lo que no cumple y decido qué entra a la rama principal.',
      detalle: 'Las pruebas no son opcionales: FinancyAI tiene 54 archivos de pruebas e InsightLab más de 200 pruebas en el backend.',
    },
    {
      titulo: 'Revisar con agentes especializados',
      ia: 'Subagentes de revisión, QA y calidad leen el código con criterios distintos.',
      yo: 'Priorizo los hallazgos, pruebo en dispositivos reales y valido con personas.',
      detalle: 'Uso Claude Code con skills, hooks y subagentes propios. Dojo SDD es el sistema que armé para entrenar exactamente este flujo.',
    },
    {
      titulo: 'Publicar y medir',
      ia: 'Automatiza despliegues, capturas, reportes y tareas repetitivas.',
      yo: 'Vigilo costos de IA, rendimiento y lo que dicen los usuarios para decidir lo siguiente.',
      detalle: 'Publicar en App Store y Google Play, o en un dominio propio, es parte del trabajo, no un extra.',
    },
  ],
  en: [
    {
      titulo: 'Specify before coding',
      ia: 'Asks uncomfortable questions and finds gaps and edge cases in the spec.',
      yo: 'I define the problem, who it is for, the acceptance criteria and what is out of scope.',
      detalle: 'Every feature starts with a short, approved spec. That is the difference between "coding with AI" and letting AI improvise.',
    },
    {
      titulo: 'Plan the architecture',
      ia: 'Proposes alternatives, estimates effort and flags the risks of each option.',
      yo: 'I choose the stack, the cost and latency limits, and how data is protected.',
      detalle: 'Decisions are written down in the repository, so any person (or agent) can understand why the system is the way it is.',
    },
    {
      titulo: 'Build test-first',
      ia: 'Writes code and tests in small tasks, one at a time.',
      yo: 'I review every change, fix what falls short and decide what reaches the main branch.',
      detalle: 'Tests are not optional: FinancyAI has 54 test files and InsightLab has more than 200 backend tests.',
    },
    {
      titulo: 'Review with specialized agents',
      ia: 'Review, QA and quality subagents read the code with different criteria.',
      yo: 'I prioritize findings, test on real devices and validate with people.',
      detalle: 'I use Claude Code with my own skills, hooks and subagents. Dojo SDD is the system I built to train exactly this workflow.',
    },
    {
      titulo: 'Ship and measure',
      ia: 'Automates deployments, screenshots, reports and repetitive work.',
      yo: 'I watch AI costs, performance and user feedback to decide what comes next.',
      detalle: 'Shipping to the App Store, Google Play or a custom domain is part of the job, not an extra.',
    },
  ],
};

export const pasosDe = (lang: Idioma) => PASOS[lang];

export interface Servicio { titulo: string; para: string; incluye: string[]; plazo: string }

const SERVICIOS: Record<Idioma, Servicio[]> = {
  es: [
    {
      titulo: 'Landing page que convierte',
      para: 'Para negocios que necesitan clientes, no solo una web bonita.',
      incluye: ['Diseño a la medida de tu marca', 'Rendimiento y SEO técnico de nivel 95+', 'Formularios, WhatsApp y analítica de conversiones', 'Publicación en tu dominio'],
      plazo: '1 a 2 semanas',
    },
    {
      titulo: 'App web o móvil con IA',
      para: 'Del prototipo a la tienda: Android, iOS o web, con un asistente de IA integrado.',
      incluye: ['Especificación y diseño del producto', 'App con React Native y Expo, o web con Next.js o Astro', 'IA con costos y límites controlados', 'Publicación en App Store y Google Play'],
      plazo: '4 a 10 semanas',
    },
    {
      titulo: 'Automatización con agentes',
      para: 'Tareas repetitivas resueltas por agentes de IA que trabajan con tus herramientas.',
      incluye: ['Análisis del proceso actual', 'Agentes con herramientas y aprobación humana', 'Integración con tus sistemas y datos', 'Panel para supervisar lo que hacen'],
      plazo: '2 a 4 semanas',
    },
  ],
  en: [
    {
      titulo: 'Landing pages that convert',
      para: 'For businesses that need customers, not just a pretty website.',
      incluye: ['Design tailored to your brand', 'Performance and technical SEO scoring 95+', 'Forms, WhatsApp and conversion analytics', 'Published on your own domain'],
      plazo: '1 to 2 weeks',
    },
    {
      titulo: 'Web or mobile app with AI',
      para: 'From prototype to app store: Android, iOS or web, with a built-in AI assistant.',
      incluye: ['Product spec and design', 'React Native and Expo apps, or Next.js and Astro websites', 'AI with controlled costs and limits', 'Publishing to the App Store and Google Play'],
      plazo: '4 to 10 weeks',
    },
    {
      titulo: 'Automation with agents',
      para: 'Repetitive work handled by AI agents that use your tools.',
      incluye: ['Analysis of your current process', 'Agents with tools and human approval', 'Integration with your systems and data', 'A dashboard to supervise what they do'],
      plazo: '2 to 4 weeks',
    },
  ],
};

export const serviciosDe = (lang: Idioma) => SERVICIOS[lang];
