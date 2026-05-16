# CityNetra — AI Smart City OS for Mumbai

## Problem Statement
Build the most visually stunning hackathon prototype for an AI-powered Smart City OS for Mumbai. Judges should say "this looks like it ships in 2027" within 3 seconds.

## Architecture
- **Frontend**: React + Vite (migrated from CRA) + Framer Motion + GSAP + React Leaflet + Recharts
- **Backend**: FastAPI + MongoDB (minimal backend; all city data is simulated in-memory)
- **Design System**: Electric cyan (#00D9FF) + Deep violet (#7B61FF) glassmorphism, Space Grotesk + Outfit fonts

## What's Been Implemented (v1 + v2 - May 2026)
- ✅ Vite migration from CRA (Vite 8 with OXC, configured allowedHosts)
- ✅ **Navbar**: Fixed glassmorphism, pulsing CITYNETRA logo, scroll darkening, gradient CTA, 6 nav links
- ✅ **Hero Section**: 100vh animated, Mumbai skyline SVG (Sea Link + buildings), rain particles (120), GSAP floating particles (60), gradient headline, 3 floating stat widgets
- ✅ **City Pulse**: React Leaflet dark map (CartoDB), 7 pulsing custom markers, live-updating metrics panel (useLiveMetrics hook), Dadar→BKC congestion corridor polyline
- ✅ **Smart Commute Predictor**: Origin/destination dropdowns (20 locations), time picker, 1.8s animated loading state, AI insight box, route timeline, carbon savings
- ✅ **Digital Twin Canvas**: HTML5 Canvas particle simulation, 120 particles on 6 road paths, congestion heat zones, rain overlay, layer toggle (Traffic/Flood/Crowd/Emergency Mode)
- ✅ **Flood & Emergency Intelligence**: Leaflet map with flood polygons (5 zones), severity meter, safe route protocol (Magic Moment 2), emergency contacts
- ✅ **Community Pulse Feed**: Live scrolling 12-card feed, RAF auto-scroll+pauseOnHover, AnimatePresence slide-in on new cards, trust bars, upvote buttons, AI verified badges, SVG zone density rings, Submit Report modal
- ✅ **Sustainability Dashboard**: 4 animated counter cards (framer-motion animate()), Recharts sparklines, punchline impact banner
- ✅ **App Showcase**: 3 iPhone 15 Pro CSS mockups at -6°/0°/+6°, screen simulations (flood alert, live map, emergency mode), Framer Motion entrance
- ✅ **Footer**: Grid layout, 4-column links, social icons
- ✅ **AI Insights Bank**: 35 entries, all Mumbai-specific with landmark references and exact numbers
- ✅ **Custom Cursor**: Cyan dot + ring with lag follow
- ✅ **Data Layer**: useLiveMetrics hook (3s updates), useAlertFeed hook (8-12s new alerts), predictCommute algorithm, Mumbai Locations DB (20 locations)

## User Personas
- Hackathon judges evaluating civic tech/AI solutions
- Smart city decision makers and urban planners
- MCGM officials, transit authorities

## Core Requirements (Static)
- Visually stunning, 2027-era aesthetic
- Glassmorphism cards throughout
- All animations using Framer Motion + GSAP
- All data simulated (no real city APIs)
- Performance: React.memo, RAF canvas, lazy components
- Dark theme: #020817 background

## Prioritized Backlog

### P0 - Done ✅
- Hero, City Pulse, Commute Predictor, Digital Twin, Flood Intelligence

### P1 - Next Phase
- Community Pulse Feed (live scrolling reports, auto-scroll, slide-in animation)
- Sustainability Dashboard (animated counters, Recharts sparklines)
- App Showcase (3 iPhone mockups at angles)
- Complete Footer enhancement (City Health Index widget)

### P2 - Future
- Commute predictor alternate routes panel
- Rain overlay on Leaflet map
- Sound/haptic feedback for emergency alerts
- Share/export AI prediction reports

## Next Tasks
1. Add Community Pulse Feed section with auto-scrolling reports
2. Add Sustainability Dashboard with animated counters
3. Add more AI insights (expand from 22 to 35)
4. Enhance Emergency Mode with more dramatic canvas effects
5. Add smooth scroll section navigation from navbar
