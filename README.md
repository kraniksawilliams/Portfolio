# Kraniksa W — Portfolio

Premium SaaS-style portfolio for Data Analyst / AI & ML Engineer.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **Recharts** (skills bar charts)
- **Framer Motion** (animations — add as needed)
- **GitHub REST API** (live project fetch with fallback)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel (Recommended)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select the repo → Deploy (zero config needed)

## Customise

All content lives in `lib/data.js` — edit your name, experience, skills, etc. there.

GitHub username is in `lib/data.js` → `PROFILE.githubUsername`.

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css       # Design tokens & global styles
│   ├── layout.jsx        # Root layout + SEO metadata
│   └── page.jsx          # Main page (assembles all sections)
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Experience.jsx
│   ├── Projects.jsx      # GitHub API + modal
│   ├── Skills.jsx        # Recharts bar charts
│   ├── Certifications.jsx
│   ├── Achievements.jsx
│   ├── Education.jsx
│   ├── Footer.jsx
│   └── SectionHeader.jsx
└── lib/
    ├── data.js           # ← Edit your content here
    └── github.js         # Repo image/name utilities
```
