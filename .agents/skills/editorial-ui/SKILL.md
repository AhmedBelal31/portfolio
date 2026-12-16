---
name: editorial-ui
description: Guide for adding or updating sections, projects, and editorial UI components in Ahmed Belal's portfolio without breaking the visual system or clean architecture.
---

# Editorial Portfolio UI Skill

Use this skill whenever adding a new project, updating skills, or creating a new section in this portfolio.

## Adding a New Project
1. Add the project icon or cover image under `public/images/projects/`.
2. Add a strongly-typed entry to `projects` in `src/data/portfolio.ts` conforming to `ProjectItem` in `src/types/portfolio.ts`.
3. Set `category` to one of `'mobile' | 'fullstack' | 'backend'` so the interactive filter bar categorizes it automatically.
4. Keep `description` to 2 concise sentences and `features` to 3–4 concrete engineering highlights.

## Creating a New Section
1. Create `src/sections/<SectionName>Section.tsx`.
2. Start every section with `<SectionHeader index="0X" label="..." title="..." />` to preserve the editorial numbering rhythm.
3. Use CSS custom properties from `src/styles/tokens.css` (`--bg-paper`, `--bg-surface`, `--ink-primary`, `--ink-muted`, `--accent`, `--border-hairline`) instead of raw hex values.
4. Register the section in `src/App.tsx` and add its anchor link to `NAV_LINKS` in `src/data/portfolio.ts`.

## Verification Checklist
- Run `npm run build` and ensure zero TypeScript (`tsc -b`) and Vite bundling errors.
- Verify mobile responsiveness (`375px`), tablet (`768px`), and desktop (`1280px+`).
- Confirm zero blue/purple AI gradients or unstyled raw links.
