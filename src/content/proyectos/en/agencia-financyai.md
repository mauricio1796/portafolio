---
titulo: FinancyAI metrics and content studio
tituloSeo: "Metrics studio run by AI agents"
slug: agencia-financyai
idioma: en
orden: 2
resumen: A dashboard where four AI agents direct, produce, research and measure FinancyAI's content on TikTok and Instagram. Each video's metrics decide what gets published next.
descripcion: "Case study: metrics and content production dashboard with four Claude agents for FinancyAI on TikTok and Instagram, with human approval."
tipo: [ia, herramientas]
estado: live
anio: "2026"
rol: Design, development and daily operation
stack: [React 19, TypeScript, Vite, Tailwind 4, Motion, Cloudflare Workers]
herramientasIA: [Claude Code, Subagents, Metricool]
portada: ../../../assets/proyectos/agencia/tablero-poster.jpg
portadaAlt: Agency dashboard with the video of the day, its production status and the per-video metrics panel.
clip:
  src: /video/agencia/tablero
  poster: ../../../assets/proyectos/agencia/tablero-poster.jpg
  ancho: 1280
  alto: 800
  alt: "Walkthrough of the dashboard (in Spanish): video of the day, per-video metrics, video studio with the agents, calendar and trends."
problema: "Publishing one video a day on two networks, alone and with 30 to 60 minutes a day, is unsustainable when numbers, ideas, trends and production live scattered across folders, chats and memory. Without measuring, you also do not know what works."
solucion: "A local dashboard that brings everything into one screen: the video of the day and its status (idea, script, render, ready, published), each video's metrics against the stage goal, the studio where agents get assignments, the next seven days and current trends in Colombia. Agents produce and analyze; a person approves what goes out."
datos:
  - { valor: "4", etiqueta: "Agents: marketing direction, video editing, trends and metrics" }
  - { valor: "1 a day", etiqueta: "Short video for TikTok and Instagram, in a 30-day campaign" }
  - { valor: "4 specs", etiqueta: "Every job starts from an approved spec" }
  - { valor: "0", etiqueta: "Posts published without a human «yes»" }
galeria:
  - { imagen: ../../../assets/proyectos/agencia/tablero-metricas.jpg, alt: "Metrics panel: views per video against the 1,000 goal, average watch time and followers per network.", pie: "The metrics study: every video is compared with the stage goal." }
  - { imagen: ../../../assets/proyectos/agencia/tablero-estudio.jpg, alt: "Video studio with an assignment to an agent, its live output, the video preview and the list of agents.", pie: "Assign work to an agent and watch its output live." }
  - { imagen: ../../../assets/proyectos/agencia/tablero-calendario.jpg, alt: "Next seven days calendar and current trends with their source.", pie: "Calendar with the 4+1 rule, and trends with source and date." }
  - { imagen: ../../../assets/proyectos/agencia/tablero-inicio.jpg, alt: "Full dashboard view with the video of the day and the metrics.", pie: "The whole day on one screen." }
arquitectura:
  - { tipo: Interface, nombre: Local dashboard, detalle: "React 19 with Tailwind 4 and Motion. Dark bento layout, tabular figures and short motion." }
  - { tipo: Agents, nombre: The agency, detalle: "Four Claude subagents with fixed roles, launched from the dashboard with live output." }
  - { tipo: Method, nombre: Specs and constitution, detalle: "Brand rules nobody breaks, plus a spec, a plan and tasks for every job." }
  - { tipo: Metrics, nombre: Analyst, detalle: "Reads TikTok and Instagram numbers through Metricool in read-only mode and writes the analysis." }
  - { tipo: Publishing, nombre: Scheduling, detalle: "Schedules TikTok and queues the Reel and Story to go out on time, even with the computer off." }
  - { tipo: Data, nombre: JSON files, detalle: "What the dashboard shows is written by the agents into versioned files." }
ia:
  hizo:
    - The director decides what goes out each day and writes the video spec.
    - The editor builds the short video with scenes, voices, music and subtitles.
    - The researcher finds current topics, hooks and sounds, with sources.
    - The analyst reads views, retention, followers and clicks, and says which format wins.
  decidi:
    - The campaign strategy, the goal for each stage and the rule of four proven formats plus one experiment.
    - That agents never publish on their own and never get publishing tools in their permissions.
    - Which metrics matter at this stage (views, watch time and followers) and which do not yet.
  verifique:
    - Dashboard numbers match each network on measurement day.
    - A «test only» mode to schedule without publishing before using it for real.
    - Every assignment logs what the agent did and what is pending.
---

## The metrics study

The core of the dashboard is the metrics panel. For each video it shows TikTok and Instagram views against the stage goal (passing 1,000 views), average watch time against a 5-second goal and follower growth. A separate block gathers clicks on the website's short links and downloads per campaign.

The analyst agent writes the numbers after reading them, and anything that could not be measured shows as «not measured» instead of being made up. Every decision about the next video is made with data, not intuition.

## Technical challenges

### Agents with live output

The dashboard launches the chosen agent with the assignment and streams its output while it works. Only one job runs at a time, it can be cancelled, and the agent's permissions are limited to reading and writing the project.

### Scheduling without being there

Social networks need the video at a public address and at an exact time. A cloud piece keeps the video for a few days and publishes it on time, so content goes out even with the computer off.

## Results

- The 30-day campaign runs from the dashboard, with one video a day and its follow-up.
- Each video's metrics are recorded and compared with the goal.
- Producing, scheduling and measuring went from several tools to a single screen.

## What I learned

A useful agent needs the same things a person on a team needs: a clear role, rules it cannot break and someone who approves. Measuring from the first video, even when numbers are small, is what makes the next one better.
