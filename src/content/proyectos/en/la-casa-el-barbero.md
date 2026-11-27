---
titulo: La Casa el Barbero
tituloSeo: "La Casa el Barbero: website and barbershop SaaS"
slug: la-casa-el-barbero
idioma: en
orden: 5
resumen: Website and management SaaS for a barbershop in Bogotá. The website attracts and converts; the SaaS, in design, automates scheduling, cash, barber payouts and WhatsApp reminders.
descripcion: "La Casa el Barbero case study: website for a barbershop in Bogotá and the design of a management SaaS with scheduling, cash and WhatsApp."
tipo: [web, clientes]
estado: beta
anio: "2026"
rol: Product, research, design and development
stack: [React 19, Vite, Tailwind CSS, Framer Motion, Supabase, WhatsApp Cloud API, PWA]
herramientasIA: [Claude Code]
enlaces:
  - { etiqueta: Visit site, url: "https://lacasaelbarbero1.netlify.app/" }
portada: ../../../assets/proyectos/la-casa-el-barbero/navaja-pantallas.jpg
portadaAlt: Owner overview in the La Casa el Barbero SaaS, with revenue, occupancy per barber and customers to win back.
clip:
  src: /video/la-casa-el-barbero/landing
  poster: ../../../assets/proyectos/la-casa-el-barbero/landing-poster.jpg
  ancho: 1280
  alto: 800
  alt: "Walkthrough of the La Casa el Barbero website: animated hero, services, gallery and story section."
problema: "The barbershop depended on social media and word of mouth, and its operations lived in notebooks and chats: WhatsApp bookings answered by hand, cash on paper, barber payouts calculated at the end of the day and customers who stopped coming without anyone noticing. Existing software charges a commission per new customer, resells WhatsApp at a markup or does not understand Colombian payments."
solucion: "Two products for the same business. A website with a classic identity that steers everything toward booking. And a management SaaS, provisionally named Navaja, that automates scheduling, reminders, a register with Colombian payment methods, transparent payouts for each barber and customer win-back, with an indicator dashboard for the owner. The goal: barbers just cut hair."
datos:
  - { valor: "5 modules", etiqueta: "In the SaaS first version: scheduling, cash, payouts, customers and dashboard" }
  - { valor: "4", etiqueta: "Market gaps no software in Colombia solves together" }
  - { valor: "50%", etiqueta: "Pilot goal for appointments booked online" }
  - { valor: "< 8%", etiqueta: "Pilot goal for missed appointments (no-show)" }
demo:
  src: /video/la-casa-el-barbero/sistema-navaja
  poster: ../../../assets/proyectos/la-casa-el-barbero/sistema-navaja-poster.jpg
  ancho: 1280
  alto: 800
  alt: "Walkthrough of the SaaS visual system (in Spanish): brand, palette, components, owner overview, day schedule and customization."
  titulo: "Walkthrough of the SaaS visual system: palette, components and the most-used screens, with sample data (in Spanish)."
galeria:
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/navaja-pantallas.jpg, alt: "Owner overview in the SaaS: daily revenue, services, average ticket, occupancy, no-show and online bookings, with a revenue chart and occupancy per barber.", pie: "Owner overview: every indicator with an industry benchmark." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/navaja-pantallas-2.jpg, alt: "Customers to win back and the day schedule per barber, with confirmed and pending appointments.", pie: "At-risk customers and the day schedule per barber." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/navaja-personaliza.jpg, alt: "Brand settings for each barbershop: logo, color and typography, with automatic contrast checks.", pie: "Each barbershop adds its brand; the system protects legibility." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/navaja-color.jpg, alt: "Cuero visual system palette with three color directions and their tokens.", pie: "Cuero visual system: colors validated for color blindness." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/landing-servicios.jpg, alt: "Website services section with vertical cards for each cut and treatment.", pie: "The website: services with visible prices." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/landing-movil-inicio.jpg, alt: "The website homepage on a phone.", formato: telefono, pie: "Website designed mobile-first." }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/landing-movil-servicios.jpg, alt: "Website services on the mobile version.", formato: telefono }
  - { imagen: ../../../assets/proyectos/la-casa-el-barbero/landing-galeria.jpg, alt: "Website work gallery with a main image and a carousel.", pie: "Gallery with carousel." }
arquitectura:
  - { tipo: Client, nombre: Installable web app, detalle: "React 19 with Vite and Tailwind, the same stack as the website. Works as an app on the barber's phone and the front desk tablet." }
  - { tipo: Data, nombre: Multi-barbershop, detalle: "Supabase with PostgreSQL. Each barbershop only sees its own information." }
  - { tipo: Messaging, nombre: WhatsApp, detalle: "Meta's official API. Each barbershop connects its existing number and keeps chatting from its phone." }
  - { tipo: Automation, nombre: Appointment engine, detalle: "Job queue and scheduled tasks inside the backend: confirmations, reminders and customer win-back." }
  - { tipo: Payments, nombre: Colombian register, detalle: "Nequi, Daviplata, Bre-B, PSE, card terminal and cash in a single register." }
  - { tipo: Dashboard, nombre: Indicators, detalle: "Revenue, average ticket, chair occupancy, online bookings, no-show and retention." }
ia:
  hizo:
    - "Market research with sources: industry size, competitors, pricing, hidden costs and industry benchmarks."
    - Drafts of the MVP scope, the automations and the design system.
    - Built the website and the visual prototype of the SaaS.
  decidi:
    - "The positioning: no commission per new customer, WhatsApp at real cost, Colombian payments and transparent payouts."
    - That the appointment engine is deterministic; AI does not invent time slots and will only join later for open questions.
    - The scope of the first version, what comes later and how to measure the pilot's success.
  verifique:
    - Every research figure carries its source and a warning when it comes from a vendor.
    - Contrast and status colors checked for people with color blindness.
    - The website tested on phones of different sizes.
---

## The website

A website that conveys the shop's tradition, with black, gold and classic typography, and steers everything toward a single action: booking an appointment. Services with prices, gallery, story, testimonials and contact, with animations that feel like a premium barbershop without sacrificing loading speed on mobile.

## The SaaS: from research to design

### What the research found

- The Colombian market is huge, fragmented and mostly informal: almost all are micro-businesses.
- Regional leaders and global marketplaces charge extra for everything, or take a percentage of each new customer's first service; that commission is the number one complaint in their reviews.
- A WhatsApp reminder costs Meta about 3 Colombian pesos; some competitors resell it for about 200.
- No software solves together what matters most in Colombia: walk-in queues combined with appointments, home services, mixed barber payouts (commission, salary or chair rent) and WhatsApp at real cost.
- A barbershop's key indicator is not acquisition but **retention**: most customers return every 2 to 5 weeks, and the system must alert when someone breaks their rhythm.

### Total automation

The design rule is that the barbershop has no chores: customers book, confirm, reschedule or cancel on WhatsApp without anyone replying, and barbers just confirm with one tap when paid in cash. In-chat booking uses native WhatsApp forms with live availability.

### Roadmap and pilot

Foundations, scheduling, cash, payouts, customers and dashboard, in that order, followed by a **two-month pilot at La Casa el Barbero** with clear goals: half of appointments booked online, under 8% missed appointments, closing the register in under 10 minutes and payouts with no disputes.

*The SaaS is in design: it exists as research, a spec and a visual system with sample data. It is not a launched product yet.*

## What I learned

Working with a real business changes the question. It is not "what website do they need" but "what eats their time every day". The website attracts customers; the software gives the owner their hours back.
