<div align="center">

# Ahmed Belal — Engineering Portfolio

**Flutter Mobile Developer & Backend Developer (.NET / ASP.NET Core)**

An editorial, bilingual (`EN` / `AR` RTL) portfolio showcasing production iOS & Android applications, full-scale ERP systems, and concurrent ASP.NET Core REST APIs — featuring dual-theme support, flagship case-study spotlights, and an interactive screenshot gallery lightbox.

<p>
  <a href="https://ahmedbelal31.github.io/portfolio/">
    <img src="https://img.shields.io/badge/Live%20Demo-ahmedbelal31.github.io-E86A33?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/React-TypeScript-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React and TypeScript" />
  <img src="https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Framer%20Motion-Animations-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Theme-Dark%20%26%20Light-141311?style=for-the-badge" alt="Dark and Light Theme" />
  <img src="https://img.shields.io/badge/L10n-EN%20%7C%20AR%20RTL-1E4D3B?style=for-the-badge" alt="English and Arabic RTL" />
  <img src="https://img.shields.io/badge/CI%2FCD-GitHub%20Pages-22C55E?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Pages CI/CD" />
</p>

</div>

---

## Featured Flagship Systems

| Flagship Project | Category | Engineering Highlights | Links |
| :--- | :--- | :--- | :--- |
| **MyCIC** — Canadian International College | Mobile (`Flutter`) | 100K+ academic community, 50K+ Play downloads, stabilized from daily bugs to zero issues, 4 roles (Student · Instructor · Applicant · Parent) | [Play Store](https://play.google.com/store/apps/details?id=com.cic.mycic&hl=en&pli=1) · [App Store](https://apps.apple.com/eg/app/my-cic/id6471539081) |
| **Cadeau** — Social Gifting App | Mobile (`Flutter`) | Modernized pre-null-safety legacy app, migrated media to Supabase Storage, 10K+ Play downloads & 103 reviews | [Play Store](https://play.google.com/store/apps/details?id=com.sindoapps.cadeau) · [App Store](https://apps.apple.com/eg/app/cadeau/id1461914644) |
| **Fitrix** — Fitness & Coaching Platform | Full-Stack (`Flutter` + `ASP.NET Core` + `SignalR`) | Dual Member/Trainer modes, custom workouts, body-composition analytics charts, live SignalR chat, Hive offline-first persistence | [Play Store](https://play.google.com/store/apps/details?id=com.fitrix.gym) · [App Store](https://apps.apple.com/eg/app/fitrix-gym/id6814730715) |
| **KINGS GYM** — Gym ERP & Trainer WFM | Full-Stack (`Flutter` + `Firebase` + `Supabase`) | 39 feature modules, 94+ screens, dual Owner/Trainer workspaces, 52 RBAC permissions (351-line Firestore Rules), automated payroll & QR cards, 41 unit tests | [GitHub Showcase](https://github.com/AhmedBelal31/KINGS-GYM) |
| **QueueFlow** — Queue & Appointment API | Backend (`.NET 11` / `ASP.NET Core`) | 10 vertical-slice modules, EF Core `RowVersion` optimistic concurrency, `BackgroundService` worker, JWT + `actorId`, RFC 9110 `ProblemDetails`, Scalar OpenAPI | [GitHub](https://github.com/AhmedBelal31/Queue-Flow) · [Live App](https://queue-flow-eg.vercel.app) · [API Docs](https://queueflow-api.runasp.net/scalar/v1) |

Additional shipped apps featured in the portfolio grid include **EDIN University**, **We Achieve**, **CIC Bus**, and **YallaBuy**.

---

## Architecture & Editorial UX Highlights

- **Alternating Flagship Case Studies**: Data-driven `flagship` spotlight cards (`ProjectsSection` + `ProjectCard`) alternate media placement across desktop viewports and stack cleanly on tablet/mobile.
- **Category Filtering**: Instant filtering across `All Projects`, `Mobile (Flutter)`, `Backend (.NET)`, and `Full-Stack` powered by `framer-motion` layout transitions.
- **Case-Study Modal & Interactive Lightbox**: `ProjectModal` pairs engineering impact stories, metrics, and stack tags with `ProjectGallery` — a horizontal screenshot strip and accessible fullscreen lightbox (`Escape`, `ArrowLeft`/`ArrowRight`, Prev/Next controls).
- **Unified Project Action Links**: `ProjectLinks` consistently surfaces `Live App`, `API Docs`, `GitHub`, `Play Store`, and `App Store` links across cards and modals.
- **Dual-CV Resume Center**: Dedicated `ResumeSection` plus native `<dialog>` `ResumeModal` offering live in-browser PDF preview, instant track switching (`Flutter Mobile` vs `.NET Backend`), direct downloads, and new-tab fallbacks — surfaced from the navbar, hero quick-action chips, resume cards, and footer.
- **Dual Theme & Bilingual RTL**: `PreferencesContext` persists Dark/Light theme and `EN` / `AR` (`dir="rtl"`) language preferences in `localStorage`.
- **Editorial Motion & Restraint**: Warm neutral tokens (`tokens.css`), `TiltCard`, `SpotlightCursor`, `ScrollProgress`, and `KineticMarquee` with `prefers-reduced-motion` awareness.
- **Clean Separation of Concerns**: Strictly organized into `types/`, `data/`, `context/`, `components/`, `sections/`, `utils/`, and `styles/` — zero hardcoded project copy in JSX.

---

## Project Structure

```text
portfolio/
├── .github/workflows/
│   └── deploy.yml             # Automated build & deploy to GitHub Pages
├── public/
│   ├── Ahmed_Belal_(Flutter_Developer).pdf
│   ├── Ahmed_Belal_(Backend_.NET_Developer).pdf
│   └── images/projects/       # Project icons, showcase banners & screenshot galleries
│       ├── fitrix/            # Fitrix app screenshots
│       ├── home_banners/      # Flagship banners (cic, kings_gym, queueflow.svg, fitrix)
│       ├── icons/             # App & API icons
│       └── kings_gym/         # KINGS GYM ERP screenshots
├── src/
│   ├── components/            # Navbar, ResumeModal, ProjectCard, ProjectModal, ProjectGallery, ProjectLinks, TiltCard...
│   ├── context/               # PreferencesContext (theme + EN/AR RTL state)
│   ├── data/                  # portfolio.ts & i18n.ts (single source of content)
│   ├── sections/              # Hero, Experience, Projects, Skills, About, Resume, Contact
│   ├── styles/                # tokens.css & global.css
│   ├── types/                 # TypeScript interfaces (ProjectItem, ProjectScreenshot...)
│   ├── utils/                 # Asset URL helper for GitHub Pages base paths
│   ├── App.tsx                # Root page composition
│   └── main.tsx               # React entrypoint
└── package.json
```

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **UI & Language** | React + TypeScript |
| **Bundler & Dev Server** | Vite |
| **Motion & Interactions** | Framer Motion |
| **Icons** | Lucide React |
| **Styling** | Vanilla CSS with custom design tokens (`src/styles/tokens.css`) |
| **Deployment** | GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`) |

---

## Local Development

```bash
# 1. Clone repository
git clone https://github.com/AhmedBelal31/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Type-check and build production bundle
npm run build

# 5. Preview production build locally
npm run preview
```

### Customizing Content

All copy, career history, skills, links, and project case studies live inside [`src/data/portfolio.ts`](src/data/portfolio.ts) and [`src/data/i18n.ts`](src/data/i18n.ts). Add project banners/screenshots under `public/images/projects/` and reference them with relative paths — `assetUrl()` resolves them automatically for GitHub Pages.

---

## Automated Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies, runs `npm run build`, uploads `./dist`, and deploys directly to GitHub Pages.

---

<div align="center">

**Built by [Ahmed Belal](https://github.com/AhmedBelal31)**

<p>
  <a href="https://ahmedbelal31.github.io/portfolio/">Live Portfolio</a> •
  <a href="https://github.com/AhmedBelal31">GitHub</a> •
  <a href="https://www.linkedin.com/in/ahmedbelal31">LinkedIn</a> •
  <a href="mailto:ahmedbelal1.exe@gmail.com">Email</a>
</p>

</div>
