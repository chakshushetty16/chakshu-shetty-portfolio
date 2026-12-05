# Chakshu Shetty — Personal Portfolio

Personal portfolio website for **Chakshu Shetty** — Computer Science & Engineering (AI & Machine Learning) undergraduate at IIIT Nagpur, aspiring Product Manager, strategist, and AI-driven product builder.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Layered CSS (`@layer reset, tokens, base, layout, components, utilities, motion`) with OKLCH color tokens, `Instrument Serif` + `Inter Tight` + `JetBrains Mono`, scroll-driven animations, bento subgrid, and pointer spotlight tiles
- **Icons:** Lucide React + custom SVG brand icons
- **Deployment Target:** Vercel (`https://chakshu-shetty-portfolio.vercel.app`)

## Folder Structure

```text
chakshu-shetty-portfolio/
├── public/
│   ├── Chakshu_Shetty.pdf     # Downloadable resume
│   ├── favicon.svg            # Monogram favicon
│   └── images/
│       ├── portrait.jpg       # Hero portrait
│       └── candid.jpg         # Hover editorial portrait
├── src/
│   ├── components/
│   │   ├── BrandIcons.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Skills.tsx
│   │   ├── Tile.tsx
│   │   └── WorkBento.tsx
│   ├── data/
│   │   └── portfolioData.ts   # Verified resume content
│   ├── styles/
│   │   └── bombastic.css      # Layered editorial design system
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```

## Local Development & Deployment

```bash
npm install
npm run dev      # Local dev server
npm run lint     # Run oxlint
npm run build    # Type-check & production build
vercel --prod    # Deploy production build to Vercel
```
