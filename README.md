# Chakshu Shetty — Personal Portfolio

Personal portfolio website for **Chakshu Shetty** — Computer Science & Engineering (AI & Machine Learning) undergraduate at IIIT Nagpur, aspiring Product Manager, strategist, and AI-driven product builder.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Deployment Target:** Vercel (`vercel.json` included)

## Key Features

- **Editorial Light & Dark Mode:** Clean, high-contrast UI with persisted theme preference and `prefers-reduced-motion` accessibility support.
- **Verified Resume-Grounded Content:** Experience, projects, technical & product skills, education, certifications, and leadership highlights sourced directly from `Chakshu_Shetty.pdf`.
- **Interactive Project Filtering & Case Study Modal:** Filter between *Product Strategy* and *AI & Engineering* builds and inspect detailed breakdowns.
- **Functional Resume Download:** Original resume PDF served from `public/Chakshu_Shetty.pdf`.
- **Validated Contact Form & Direct Channels:** Client-side form validation with pre-filled `mailto:` draft support and one-click email copying.
- **SEO & Open Graph Ready:** Configured meta tags, Open Graph tags, and custom SVG favicon.

## Folder Structure

```text
chakshu-shetty-portfolio/
├── public/
│   ├── Chakshu_Shetty.pdf     # Downloadable resume
│   └── favicon.svg            # Custom monogram favicon
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── EducationCredentials.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── Projects.tsx
│   │   ├── SectionHeading.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolioData.ts   # Single source of truth for portfolio content
│   ├── types/
│   │   └── portfolio.ts       # TypeScript interfaces
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Type-check and create production build
npm run build

# Preview production build locally
npm run preview
```

## Updating Portfolio Content

1. **Profile, Experience, Projects, Skills, Education & Achievements:** Edit `src/data/portfolioData.ts`.
2. **Resume PDF:** Replace `public/Chakshu_Shetty.pdf` with the updated PDF keeping the same filename (or update `PROFILE.resumePath` in `src/data/portfolioData.ts`).

## Deploying to Vercel

1. Push the repository to GitHub (already configured on `main`).
2. Visit [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import `chakshushetty16/chakshu-shetty-portfolio`.
4. Confirm the detected settings (also pre-configured in `vercel.json`):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Every subsequent push to `main` triggers an automatic production redeployment.
