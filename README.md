# Rahul Mishra — Biotechnology × Computational Science Portfolio

Production-ready React + Vite + Tailwind CSS + GSAP + Framer Motion portfolio.

## Structure (Easy Future Maintenance)
- `src/data/portfolioData.ts` — All personal details, education, skills, projects, certifications, and links.
- `src/components/HeroSection.tsx` — Cinematic opening preloader, particle field, portrait reveal, and CTA buttons.
- `src/components/AboutAndEducation.tsx` — "Beyond the Lab" bio, stack marquee, and Education timeline.
- `src/components/SkillsWall.tsx` — Computational, Bioinformatics, and 3-tier Laboratory skills.
- `src/components/ProjectsShowcase.tsx` — Gastric Cancer (`GSE17154`) & `BioBuddy` showcases.
- `src/components/ResearchUniverse.tsx` — 10-node research curiosity graph & interactive dot-matrix canvas.
- `src/components/FoundationAndResume.tsx` — Foundation pillars, certifications, achievements, and Resume download.
- `src/components/ContactAndFooter.tsx` — Direct contact, validated form (`mailto:`), and footer.
- `public/rahul-portrait.jpg` & `public/Rahul_Mishra_Resume.pdf` — Verified static assets.

## Local Development
```bash
npm install
npm run dev
npm run build
```

## GitHub + Vercel Deployment
1. Push this `portfolio` folder to a GitHub repository (`main` branch).
2. Import the repository on [vercel.com](https://vercel.com) (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Every push to `main` triggers an automatic Production Deployment; every pull request or feature branch triggers an automatic Preview Deployment.
