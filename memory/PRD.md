# CityNetra — AI Smart City OS for Mumbai

## Problem Statement
Build the most visually stunning hackathon prototype for an AI-powered Smart City OS for Mumbai. Judges should say "this looks like it ships in 2027" within 3 seconds.

## Architecture
- **Frontend**: React + Vite 8 (OXC) + Framer Motion + GSAP + React Leaflet + Recharts + TailwindCSS
- **Backend**: FastAPI + MongoDB (minimal; all city data is simulated client-side)
- **Theme System**: CSS variable–driven dark+light themes via `data-theme` attribute on `<html>`, persisted in `localStorage` (`citynetra-theme`)
- **Design**: Electric cyan (#00D9FF) + Deep violet (#7B61FF) + Glassmorphism. Space Grotesk + Outfit fonts. Dark mode = cyberpunk navy, Light mode = clean Apple-style white.

## What's Been Implemented (v3 — May 2026)

### Sections (v1 + v2)
- ✅ Navbar (now with hamburger + theme toggle)
- ✅ Hero (responsive particles, hidden stat widgets on mobile)
- ✅ City Pulse (Leaflet map + live metrics + **rain overlay**)
- ✅ Smart Commute Predictor (responsive form)
- ✅ Digital Twin Canvas (particle simulation + mobile layer pill row)
- ✅ Flood & Emergency Intelligence (Leaflet + flood polygons + **rain overlay**)
- ✅ Community Pulse Feed (auto-scroll + submit modal)
- ✅ Sustainability Dashboard (animated counters + Recharts sparklines)
- ✅ App Showcase (3 iPhone mockups, stack on mobile)
- ✅ Footer with **live City Health Index widget** (4 metrics, 3.5s refresh) + animated grid background

### v3 New Capabilities (May 2026)
- ✅ **Light/Dark Theme System** — Default dark, toggle in Navbar, persisted to `localStorage['citynetra-theme']`. CSS variables drive every surface, text, border, and map tile (Carto `dark_all` ↔ `light_all`).
- ✅ **Full Responsive Refactor** — Mobile (≤768px), Tablet (≤1024px), Desktop. Hamburger menu, responsive grids, adaptive particle counts (Hero rain 120→40 on mobile), custom cursor disabled on touch devices.
- ✅ **Animated Rain Overlay** — `<RainOverlay />` component placed over Leaflet maps, theme-aware (blue drops on dark, multiply-blended cyan on light).
- ✅ **Footer Enhancement** — Live `<CityHealthWidget />` with 4 rotating metrics + animated grid background.

## User Personas
- Hackathon judges evaluating civic tech / AI solutions
- Smart-city decision makers, urban planners
- MCGM officials, transit authorities, news media

## Prioritized Backlog

### P0 — Done ✅
- All core sections
- Theme system + responsive + rain overlay + footer widget

### P1 — Next phase candidates
- Commute predictor alternate routes panel (3 alternate route cards under primary result)
- Share/export AI prediction reports (PNG/PDF)
- Sound/haptic feedback for emergency alerts (Web Audio API)
- Save report as PWA (manifest + service worker)

### P2 — Backlog
- Real backend hook-up: connect Mumbai data to an actual MongoDB collection
- A11y pass (aria-live for the alert feed, keyboard nav for nav links)
- Refactor Footer + CityHealthWidget into `/components/Footer.jsx`
- Internationalisation (Hindi + Marathi locale toggle)

## Theming details
- Variables defined in `/app/frontend/src/index.css`:
  - Surface: `--bg-page`, `--bg-deep`
  - Text: `--c-text`, `--c-text-rgb`
  - Brand: `--primary` (cyan, deeper in light), `--accent`, `--danger`, `--success`, `--warning`
  - Rain: `--rain-color` (theme-aware)
- Switch is driven by `<html data-theme="light|dark">`
- `useTheme()` hook from `/app/frontend/src/hooks/useTheme.jsx`

## Test status (May 2026)
- Iteration 3 test report: `/app/test_reports/iteration_3.json` — **21/21 PASS**, zero console errors
- Verified across viewports: 1920×1080, 1440×900, 1024×768, 768×600, 390×844
