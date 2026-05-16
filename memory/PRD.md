# CityNetra — AI Smart City OS for Mumbai

## Problem Statement
Build the most visually stunning hackathon prototype for an AI-powered Smart City OS for Mumbai. Judges should say "this looks like it ships in 2027" within 3 seconds.

## Architecture
- **Frontend**: React + Vite 8 (OXC) + Framer Motion + GSAP + React Leaflet + Recharts + TailwindCSS
- **Backend**: FastAPI + MongoDB (minimal; all city data is simulated client-side)
- **Theme System**: CSS-variable driven dark+light themes via `data-theme` attribute on `<html>`, persisted in `localStorage` (`citynetra-theme`). Default = Dark.
- **Design**: Electric cyan (#00D9FF) + Deep violet (#7B61FF) + Glassmorphism. Space Grotesk + Outfit fonts. Dark mode = cyberpunk navy, Light mode = clean Apple-style white.

## What's Been Implemented

### Sections
- ✅ Navbar with hamburger menu (mobile) + theme toggle
- ✅ Hero (responsive particles, hidden stat widgets on mobile)
- ✅ City Pulse (Leaflet map + live metrics + rain overlay)
- ✅ Smart Commute Predictor (responsive form)
- ✅ Digital Twin Canvas — Catmull-Rom smooth curves, particle motion-blur trails, double-stroke roads, coastal ring road + Kurla zone, theme-aware bg/grid/rain
- ✅ Flood & Emergency Intelligence (Leaflet + flood polygons + rain overlay, fully theme-aware bg)
- ✅ Community Pulse Feed (auto-scroll + submit modal)
- ✅ Sustainability Dashboard (animated counters, 2x2 grid on mobile)
- ✅ App Showcase (3 iPhone mockups, stack vertically on mobile)
- ✅ Footer with live City Health Index widget (4 metrics, 3.5s refresh) + animated grid background

### v3 (May 2026) — Theme + Responsive + Rain Overlay
- ✅ Light/Dark Theme System — `localStorage['citynetra-theme']`, CSS variable system
- ✅ Full Responsive Refactor — Mobile (≤768px), Tablet (≤1024px), Desktop. Hamburger menu, adaptive particle counts.
- ✅ Animated Rain Overlay — Reusable `<RainOverlay />`, theme-aware blend modes
- ✅ Footer City Health Widget — 4 rotating metrics

### v4 (May 2026) — Bug Fix Patch
- ✅ Horizontal mobile overflow eliminated (`overflow-x: clip` on html/body/section + `min-width:0` on grid children) — verified scrollWidth == clientWidth at 360, 390, 414, 768 viewports
- ✅ Flood section light-mode gradient — replaced hardcoded `#0a0510` with theme-aware `var(--bg-deep)`
- ✅ Digital Twin canvas visual upgrade — Catmull-Rom spline interpolation, particle trails, double-stroke roads, new coastal ring + Kurla zone, theme-aware bg/grid/rain

## User Personas
- Hackathon judges evaluating civic tech / AI solutions
- Smart-city decision makers, urban planners
- MCGM officials, transit authorities, news media

## Prioritized Backlog

### P0 — Done ✅
- All core sections, theme system, responsive, rain overlay, footer widget, mobile overflow + Digital Twin visualization

### P1 — Next phase candidates
- Commute predictor alternate routes panel (3 alternate route cards)
- Share/export AI prediction reports (PNG/PDF)
- Sound/haptic feedback for emergency alerts (Web Audio API)
- Auto-replay "Demo Tour" — 60-second hands-free section spotlight reel

### P2 — Backlog
- Convert to PWA (manifest + service worker)
- Real backend hook-up (MongoDB collections, FastAPI endpoints)
- A11y pass (aria-live, keyboard nav, focus rings)
- Refactor Footer + CityHealthWidget into `/components/Footer.jsx`
- Internationalisation (Hindi + Marathi locale toggle)

## Test status
- Iteration 4 report: `/app/test_reports/iteration_4.json` — **16/16 PASS** (zero overflow on 4 mobile viewports, Flood light gradient confirmed, Digital Twin curves verified, zero console errors)
- Iteration 3 report: `/app/test_reports/iteration_3.json` — 21/21 PASS (Theme + Responsive + Rain Overlay + Footer Widget)
