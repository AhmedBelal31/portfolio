---
trigger: always_on
description: Clean code, architecture, and editorial design rules for the portfolio website.
---

# Portfolio Clean Code & Design Rules

## 1. Architecture & File Structure
- Keep `src/` strictly separated by responsibility:
  - `src/types/` — TypeScript interfaces and domain types only.
  - `src/data/` — Pure content/configuration data (no JSX, no side effects).
  - `src/styles/` — Design tokens (`tokens.css`) and base/layout rules (`global.css`).
  - `src/components/` — Small, reusable, stateless or lightly stateful UI primitives.
  - `src/sections/` — Top-level page sections composed from `components/` and `data/`.
- Never hardcode copy or project data inside JSX components; always read from `src/data/portfolio.ts`.
- Keep each component focused on a single responsibility and under ~150 lines.

## 2. TypeScript & React Standards
- Use explicit TypeScript interfaces for all props and data models. Avoid `any`.
- Prefer semantic HTML (`<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`).
- Use `aria-label`, `aria-expanded`, and keyboard navigation (`Escape` to close modals) for accessibility.
- Avoid unnecessary `useEffect` hooks; derive state directly during render when possible.

## 3. Visual & Anti-AI-Slop Design Rules
- **No generic AI palettes**: Never use neon blue/purple gradients, glowing dark-mode glassmorphism cards, or floating blob backgrounds.
- **Editorial restraint**: Use a warm, tactile neutral palette (Warm Paper `#F6F4EF`, Ink `#141311`, Muted Stone `#5F5B54`, Terracotta Accent `#C4532E`, Deep Forest `#1E4D3B`), crisp 1px hairlines, and generous whitespace.
- **Typography hierarchy**: Pair an editorial serif (`Instrument Serif`) for display headings with a geometric/humanist sans (`Plus Jakarta Sans`) for body copy and a monospace (`JetBrains Mono`) for technical metadata, indices, and stack tags.
- **Motion with purpose**: Use subtle, physics-based `framer-motion` transitions (`ease: [0.22, 1, 0.36, 1]`) and respect `prefers-reduced-motion`.
