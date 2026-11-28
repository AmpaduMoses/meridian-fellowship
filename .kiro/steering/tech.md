---
inclusion: always
---
# Tech

## Stack
- React + TypeScript, built with Vite
- Plain CSS with CSS custom properties (design tokens) for styling — no Tailwind
- Framer Motion for animation
- lucide-react for icons
- Web Audio API and small audio files for sound
- Hosted on Vercel or Netlify. No backend. No database.

## Structure
src/
  components/   reusable UI (Navbar, Footer, Button, GlitchText, GlitchImage)
  sections/     homepage sections (Hero, About, Testimonials, Gatherings)
  features/
    registration/   multi-step signup
    transformation/ cross flip and reveal
    archive/        hidden interface and escape
    glitch/         GlitchController and glitch rules
    audio/          AudioController
  content/      all text, questions and verses in typed data files
  styles/

## Rules
- All copy lives in src/content, not hard-coded in components.
- One central GlitchController (React context) owns a corruption level from 0 to 5.
  Every glitch reads from it. No component runs its own independent glitch timer.
- Keep components small and typed. No `any`.
- Player answers live in React state only, optionally sessionStorage for the current
  session. Never send them anywhere.
- Every animated component must respect prefers-reduced-motion.
