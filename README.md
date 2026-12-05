# Chakshu Shetty — Interactive 3D Personal Portfolio

A multi-page, interactive 3D personal portfolio engineered with **React 19, TypeScript, Vite, Tailwind CSS v4, Three.js / React Three Fiber / Drei, GSAP ScrollTrigger, Framer Motion, and React Router**, grounded strictly in verified details from `Chakshu_Shetty.pdf` and `Campus 2.0_Prodcon.pdf`.

**Live Production URL:** https://chakshu-shetty-portfolio.vercel.app

## Technology Stack

- **Frontend Framework:** React 19 + TypeScript + Vite 8
- **3D / WebGL:** Three.js + React Three Fiber (`@react-three/fiber`) + Drei (`@react-three/drei`) + custom GLSL procedural wave shader
- **Motion & Transitions:** GSAP (`ScrollTrigger`) + Framer Motion + `prefers-reduced-motion` support
- **Styling & Icons:** Tailwind CSS v4 + Lucide React (`Plus Jakarta Sans`, `Inter`, `IBM Plex Mono`)
- **Routing & SEO:** React Router DOM (`/` · `/about` · `/projects` · `/projects/campus-2-prodcon` · `/skills` · `/contact` · `*` 404), `sitemap.xml`, `robots.txt`, Open Graph, JSON-LD `Person` schema
- **Deployment:** Vercel (`vercel.json` SPA rewrites & PDF headers)

## Key Features

- **Interactive 3D Hero Environment:** Custom GLSL procedural wave shader backdrop, pointer-reactive rotating icosahedron core with orbital rings, optimized particle lattice, lazy-loaded code-split Three.js bundle, tab-visibility pause (`frameloop="demand"`), and WebGL ErrorBoundary fallback.
- **Dedicated Campus 2.0 Case Study (`/projects/campus-2-prodcon`):** Complete 20-part storytelling experience covering problem discovery, primary research (`n = 34` interactive charts), 6-competitor matrix, Explorer & Initiator persona switcher, 6-screen prototype journey explorer, MoSCoW MVP prioritization, 3-phase roadmap, and proposed target KPIs (explicitly badged as proposed rather than measured telemetry).
- **Verified Skills vs. Global Tech Landscape (`/skills`):** Strictly distinguishes verified resume/project skills from recommended next-step learning technologies.
- **Interactive Project Gallery (`/projects`):** Category filters, technology tag filtering, search, 3D-tilt cards, and quick preview modal.
- **Functional Resume Download & Validated Contact (`/contact`):** Serves `public/Chakshu_Shetty.pdf` and validates contact fields locally before opening a pre-filled email draft.

## Project Structure

```text
chakshu-shetty-portfolio/
├── public/
│   ├── Chakshu_Shetty.pdf
│   ├── favicon.svg
│   ├── images/portrait.jpg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── animations/        # Preloader, ScrollReveal (GSAP), TiltCard
│   │   ├── contact/           # ContactSection
│   │   ├── hero/              # HeroSection
│   │   ├── layout/            # Navbar, Footer, PageShell
│   │   ├── navigation/        # ScrollToTop
│   │   ├── projects/          # ProjectCard, ProjectPreviewModal
│   │   ├── shared/            # SectionHeader, Badge, BrandIcons
│   │   ├── skills/            # SkillsMatrix
│   │   └── three/             # HeroCanvas, ShaderBackdrop, WebGLBoundary
│   ├── data/
│   │   ├── campusCaseStudy.ts
│   │   ├── portfolioData.ts
│   │   └── techEcosystemData.ts
│   ├── hooks/
│   │   ├── usePrefersReducedMotion.ts
│   │   ├── useTabVisibility.ts
│   │   └── useWebGLSupport.ts
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── CaseStudyPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   └── SkillsPage.tsx
│   ├── styles/tokens.css
│   ├── types/portfolio.ts
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # Run oxlint
npm run build    # Type-check and build production bundle
npm run preview  # Preview production build
```

## Deployment

Pre-configured via `vercel.json` with SPA fallback routing to `/index.html`:

```bash
vercel --prod
```
