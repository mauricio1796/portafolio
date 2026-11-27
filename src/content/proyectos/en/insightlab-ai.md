---
titulo: InsightLab AI
tituloSeo: "InsightLab AI: AI-simulated surveys"
slug: insightlab-ai
idioma: en
orden: 4
resumen: A research lab that designs surveys, simulates answers with synthetic AI populations, collects real answers on mobile and produces reproducible statistics and reports.
descripcion: "InsightLab AI case study: AI-simulated surveys, reproducible statistics and reports, built with FastAPI, Next.js, Celery and PostgreSQL."
tipo: [ia, web]
estado: entregado
anio: "2026"
rol: Full-stack design and development
stack: [Next.js 16, React 19, TypeScript, FastAPI, SQLAlchemy, Celery, PostgreSQL, Pandas, SciPy, ReportLab]
herramientasIA: [Claude API, OpenAI, Claude Code]
portada: ../../../assets/proyectos/insightlab-ai/resultados.jpg
portadaAlt: InsightLab AI results with bar charts and frequency tables per question.
clip:
  src: /video/insightlab-ai/flujo
  poster: ../../../assets/proyectos/insightlab-ai/flujo-poster.jpg
  ancho: 1280
  alto: 800
  alt: "Walkthrough of a sample study (in Spanish): overview, survey editor, preview, simulation, results and reports."
problema: "Before investing in a survey with real people you need to know whether the questions work and what results to expect. Doing that by hand is slow, and survey tools do not let you test a study on hypothetical populations or rigorously separate simulated data from real data."
solucion: "A private platform for the whole cycle: design the survey, generate a reproducible synthetic population, simulate answers with Claude or OpenAI and analyze them with classical statistics. When the study is ready, real people answer through a link or QR code, and reports compare both worlds without mixing them."
datos:
  - { valor: "217", etiqueta: "Automated backend tests" }
  - { valor: "385 ms", etiqueta: "Median latency with 100 concurrent users in a load test" }
  - { valor: "18", etiqueta: "Sections in the PDF report, plus Excel, CSV and JSON" }
  - { valor: "9", etiqueta: "Question types with skip logic and versioning" }
galeria:
  - { imagen: ../../../assets/proyectos/insightlab-ai/encuesta.jpg, alt: "Survey editor with question list, wording, statistical variable and conditional logic.", pie: "Editor with skip logic, versions and mandatory human approval." }
  - { imagen: ../../../assets/proyectos/insightlab-ai/resultados.jpg, alt: "Per-question results with charts and frequency tables.", pie: "Results computed with Pandas and SciPy: AI never computes the numbers." }
  - { imagen: ../../../assets/proyectos/insightlab-ai/simulacion.jpg, alt: "Simulation detail with progress, participants, cost and status of each answer.", pie: "Simulation with cost estimate and lossless resume." }
  - { imagen: ../../../assets/proyectos/insightlab-ai/informes.jpg, alt: "Report generator for PDF, Excel, CSV and JSON with the generated files.", pie: "Reports ready to share." }
arquitectura:
  - { tipo: Client, nombre: Frontend, detalle: "Next.js 16 with React 19, accessible components and charts. The browser only talks to Next." }
  - { tipo: Server, nombre: API, detalle: "FastAPI with SQLAlchemy and Alembic migrations." }
  - { tipo: Heavy work, nombre: Worker, detalle: "Celery runs simulations in the background; they can be cancelled and resumed." }
  - { tipo: AI, nombre: Providers, detalle: "Claude, OpenAI or a free test provider, with a budget per simulation." }
  - { tipo: Data, nombre: PostgreSQL, detalle: "Studies isolated from each other; simulated and real data always kept apart." }
  - { tipo: Analysis, nombre: Statistics and reports, detalle: "Pandas, NumPy and SciPy for analysis; ReportLab and openpyxl for reports." }
ia:
  hizo:
    - Inside the product, it simulates each synthetic participant from their profile and helps draft surveys.
    - During development, it wrote most of the backend and frontend code from specs.
    - It generated tests, including the end-to-end smoke test.
  decidi:
    - That AI never computes statistics; every number comes from deterministic code.
    - Strictly separating simulated from real data and labeling it in every report.
    - Mandatory human approval of every survey and a cost estimate before simulating.
    - Reproducible populations from a seed.
  verifique:
    - 217 backend tests and end-to-end tests with Playwright.
    - A smoke test that kills the worker mid-simulation and checks it resumes without losing or duplicating answers.
    - A load test with 100 concurrent users.
---

## Technical challenges

### Simulating without fooling yourself

AI-generated answers can look like real data, and that is dangerous. The platform labels every synthetic result, warns that p-values and intervals do not describe a real population, and never mixes simulated answers with answers from people.

### Long simulations that survive failures

A simulation with hundreds of participants can take minutes. It runs in a separate worker with a record of every job, so if the process dies it is detected and resumed exactly where it stopped, without losing or repeating answers.

### Costs under control

Before simulating, the platform estimates the cost based on the model and population size, and respects a maximum budget. The test provider lets you check the whole flow without spending anything.

## Results

- Platform **delivered in November 2026**, covering the full research cycle.
- **217 backend tests** and a load test with a 385 ms median.
- **18-section** reports with explicit methodology and limitations.

*The video and screenshots use a fictional study with the test provider, on a demo database.*

## What I learned

When AI generates data, the product's value lies in the honesty of the system: what gets labeled, what gets separated and what is never asked of the model. Designing those limits mattered more than any prompt.
