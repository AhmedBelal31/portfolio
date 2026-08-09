# Ahmed Belal — Flutter Developer Portfolio

A premium, interactive, and responsive portfolio built to showcase high-quality mobile applications and mobile engineering expertise. Designed with a clean, dark-mode cinematic environment, smooth scroll-triggered animations, and a categorized developer roadmap.

🔗 **Live Demo:** [ahmedbelal31.github.io/portfolio](https://ahmedbelal31.github.io/portfolio/)

---

## ✨ Features

- **Cinematic Hero Environment** — Ambient floating particles, glowing orbits, and subtle parallax movements responding to cursor positioning.
- **Interactive Custom Cursor** — Dynamic context-aware state indicators (e.g., "VIEW", "ABOUT ME", "EXPLORE") transitioning on hover states.
- **Scroll-Triggered Timeline** — Seamless, staggered viewport-aware animations charting work experience and career progression.
- **Categorized Technical Toolkit** — Structured skill boards indexing languages, framework skills, state management, testing, and AI tools.
- **Fully Responsive** — Fluid layouts optimized across widescreen desktops, tablets, and mobile screens.
- **Automated Deployments** — Configured GitHub Actions pipeline for instant, zero-config builds to GitHub Pages on every push.

---

## 🛠️ Built With

- **Core:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Styling:** Vanilla CSS (Cinematic Dark Navy palette)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## 🚀 Local Development Setup

Follow these steps to run the portfolio on your local machine:

1. **Clone the Repository:**
   ```bash
   git clone git@github-personal:AhmedBelal31/portfolio.git
   cd portfolio
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser to view the application.

4. **Build Production Bundle:**
   ```bash
   npm run build
   ```

---

## 📋 Customizing Your Data

All portfolio text, experiences, contact options, and project showcases are decoupled from the UI logic and managed inside a single file:

📂 [src/data/portfolio.ts](file:///Volumes/Ex-SSD/Imprtant%20CS/CS/ahmed-portfolio/src/data/portfolio.ts)

To customize the content:
- Modify `personal` and `social` attributes to update personal info.
- Edit `skills` or `skillCategories` to manage tech stack lists.
- Update `projects` array to add, delete, or configure application screenshots, store links, and details.

---

## 📦 Automated Deployment (GitHub Pages)

A GitHub Actions workflow is pre-configured to deploy changes automatically.

### Deploying Updates:
1. Commit and push your changes to the `main` branch:
   ```bash
   git add .
   git commit -m "update: refresh projects data"
   git push origin main
   ```
2. The GitHub Action in `.github/workflows/deploy.yml` will automatically build the assets and push the release artifact directly to your GitHub Pages site.
