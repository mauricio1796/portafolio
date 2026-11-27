---
titulo: FinancyAI
tituloSeo: "FinancyAI: AI personal finance app"
slug: financyai
idioma: en
orden: 1
destacado: true
resumen: Personal finance app with Finn, an AI assistant that logs expenses by voice, chat or receipt photo. Live on the App Store and Google Play.
descripcion: "FinancyAI case study: a mobile finance app with an AI assistant, live on the App Store and Google Play. Product, architecture and use of AI."
tipo: [movil, ia]
app: { categoria: FinanceApplication, sistemas: "Android, iOS" }
estado: live
anio: "2025 · 2026"
rol: Product, design, mobile and backend development, release
stack: [React Native, Expo, TypeScript, Kotlin, Swift, Supabase, PostgreSQL, Cloudflare, Next.js, Astro]
herramientasIA: [Claude API, Whisper, Claude Code]
enlaces:
  - { etiqueta: App Store, url: "https://apps.apple.com/co/app/id6831830568" }
  - { etiqueta: Google Play, url: "https://play.google.com/store/apps/details?id=com.financyai.finanzaspersonales" }
  - { etiqueta: Website, url: "https://financyai.net/" }
portada: ../../../assets/proyectos/financyai/heroe-poster.jpg
portadaAlt: FinancyAI on a phone showing the month's available balance and the spending chart.
telefonos:
  - { imagen: ../../../assets/proyectos/financyai/app/finn-chat.webp, alt: "Chat with Finn: it answers how much was spent this month and whether a goal is affordable." }
  - { imagen: ../../../assets/proyectos/financyai/app/inicio.webp, alt: "FinancyAI home: money available this month, shortcuts and transactions detected by Finn." }
  - { imagen: ../../../assets/proyectos/financyai/app/registro.webp, alt: "Logging an expense with amount, category, payment method and note." }
problema: "Personal finance apps demand discipline: logging every expense by hand, reading charts and picking categories. Most young people in Colombia drop them within weeks, and the apps that connect to banks ask for access many people do not want to give."
solucion: "An app where logging costs almost nothing: you tell Finn «gasté 18 lucas en almuerzo» (Colombian slang for 18,000 pesos on lunch) and it is recorded, categorized and deducted from the budget. It also understands receipt photos, bank messages and voice, without asking for bank account access. Finn explains the month, warns before you overspend and helps you save for concrete goals."
datos:
  - { valor: "2 stores", etiqueta: "Live on the App Store and Google Play" }
  - { valor: "30", etiqueta: "Accounts created in the first weeks" }
  - { valor: "7,560", etiqueta: "Page views on financyai.net in the last 30 days" }
  - { valor: "117", etiqueta: "Proactive alerts sent by Finn" }
  - { valor: "139", etiqueta: "Transactions logged by users" }
  - { valor: "54", etiqueta: "Automated test files" }
  - { valor: "0%", etiqueta: "Server errors on the website in 30 days" }
demo:
  src: /video/financyai/demo-registro
  poster: ../../../assets/proyectos/financyai/demo-registro-poster.jpg
  ancho: 720
  alto: 1280
  alt: "Subtitled video (in Spanish): the five ways to log an expense in FinancyAI."
  titulo: "The five ways to log an expense: voice, chat with Finn, receipt photo, bank message and manual entry. Real interface with sample data (in Spanish)."
galeria:
  - { imagen: ../../../assets/proyectos/financyai/app/estadisticas.webp, alt: "Monthly statistics with Finn's diagnosis and the estimated month-end close.", formato: telefono, pie: "Finn explains the month in plain language." }
  - { imagen: ../../../assets/proyectos/financyai/app/metas.webp, alt: "Savings goals with progress, suggested weekly deposit and an emergency fund.", formato: telefono, pie: "Goals with suggested deposits." }
  - { imagen: ../../../assets/proyectos/financyai/app/automatico.webp, alt: "Automatic logging: paste the bank message and Finn turns it into an expense.", formato: telefono, pie: "Logging from a bank message." }
  - { imagen: ../../../assets/proyectos/financyai/app/gamificacion.webp, alt: "Levels, experience points and streaks to build the logging habit.", formato: telefono, pie: "Levels and streaks to build a habit." }
  - { imagen: ../../../assets/proyectos/financyai/sitio-inicio.jpg, alt: "Home page of the FinancyAI website.", pie: "Astro website: fast, accessible and with a help center." }
  - { imagen: ../../../assets/proyectos/financyai/app/deudas.webp, alt: "Debt payoff plan with the avalanche and snowball methods.", formato: telefono, pie: "Debt plan." }
  - { imagen: ../../../assets/proyectos/financyai/app/resumen-semanal.webp, alt: "Weekly summary with total spent, daily average and top categories.", formato: telefono, pie: "Weekly summary." }
arquitectura:
  - { tipo: Client, nombre: Mobile app, detalle: "React Native with Expo and TypeScript. Native modules in Kotlin and Swift, plus an iOS widget." }
  - { tipo: Server, nombre: Serverless layer, detalle: "On Cloudflare. Connects the app to the AI models and applies each plan's usage rules." }
  - { tipo: AI, nombre: Finn, detalle: "Claude with tools to log, query and plan; Whisper to understand voice." }
  - { tipo: Data, nombre: Supabase, detalle: "PostgreSQL with access restricted to each person's own data." }
  - { tipo: Operations, nombre: Admin dashboard, detalle: "Next.js with usage, purchase and support metrics." }
  - { tipo: Marketing, nombre: Website, detalle: "Static Astro site with a help center, blog and legal pages." }
ia:
  hizo:
    - Wrote a large part of the screens, services and tests from short specs.
    - Proposed database migrations and helped debug native build errors on Android and iOS.
    - Drafted help content, guides and marketing videos that I then reviewed.
  decidi:
    - "The product: who it is for, Finn's Colombian tone and what it can and cannot do."
    - The architecture, the providers and the AI model for each task, balancing cost and speed.
    - "Privacy by design: minimal data, explicit consent for AI and zero access to bank accounts."
    - The freemium model, pricing and which features are Premium.
  verifique:
    - 54 automated test files, including data permission tests.
    - Testing on real Android phones and iPhones before every release.
    - Apple and Google review to publish, including in-app purchases.
    - Lighthouse audits on every page of the website.
---

## Technical challenges

### Teaching Finn how people actually talk

Nobody types "expense of 18,000 pesos in the food category". People say «18 lucas en almuerzo», «me cayó la quincena» or «un palo para el arriendo». Finn interprets Colombian Spanish, proposes the entry and asks for confirmation before saving it, so the user always has the final word.

### Logging expenses without connecting to the bank

Connecting to the bank was the easy path, but many people do not want to grant that access. The alternative was reading what the bank already sends them: on Android the app detects the purchase notification or SMS; on iPhone a Shortcut sends the message to Finn with one tap. That required custom native modules in Kotlin and Swift.

### Useful AI that does not eat the budget

Every message to an AI model costs money. I used a fast, inexpensive model for everyday tasks, tightly scoped tools so Finn acts in few calls, and different usage rules for the free and Premium plans.

### Actually shipping

Reaching the stores meant solving in-app purchases, privacy policies, consent under Colombia's data protection law (Ley 1581), Apple and Google reviews, and a website with a help center.

## Results

- Live on the **App Store and Google Play**, with free and Premium plans.
- **30 accounts created** in the first weeks on the stores, with **139 transactions logged** and **117 proactive alerts** from Finn.
- Degree project for the Software Development Technologist program, graded **excellent**.

### The website by the numbers

financyai.net is the front door to the app. In the last 30 days, according to Cloudflare:

- **7,560 page views** and **6,790 visits**.
- **42,360 requests** served with **0% server errors**.
- **73%** of requests answered from cache, close to the visitor.
- **100 on Lighthouse on desktop** and between 94 and 99 on mobile.

*App numbers come from the database (only totals, no data about any person). Website numbers are measured at Cloudflare's edge and include search engine crawlers.*

## What I learned

AI speeds up building enormously, but what gets a product to production are the decisions around it: what not to build, how to protect data, how much each message costs and how to prove everything works. If I started over, I would measure retention from day one to decide features with data instead of intuition.
