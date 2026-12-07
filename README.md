# Nada Murad — SEO Specialist Portfolio

Portfolio website for **Nada Murad Hamdi Fawzy**, SEO Specialist (On-Page, Technical and Local SEO), presenting four case studies backed by Google Search Console screenshots.

Built with TanStack Start (React 19 + TanStack Router), Vite and Tailwind CSS v4. Every page is prerendered to static HTML at build time.

## Project structure

```
.                          ← deployable root (run every command here)
├── public/
│   ├── evidence/          ← cropped Google Search Console screenshots
│   └── Nada_Murad_SEO_Specialist_CV.pdf
├── src/
│   ├── data/projects.ts   ← ALL case-study data (figures, copy, screenshots, order)
│   ├── components/site/   ← header, footer, cards, metric grid, screenshot viewer
│   ├── routes/            ← index.tsx (home), projects.$slug.tsx (case studies)
│   └── styles.css         ← design tokens (navy, warm white, teal)
├── vite.config.ts         ← list of prerendered pages
├── vercel.json
└── package.json / bun.lock
```

To change a figure, caption or screenshot, edit `src/data/projects.ts`. Projects are ordered automatically by `totalClicks`, highest first. If you add a project, also add its path to `pages` in `vite.config.ts`.

## Routes

| URL | Page |
| --- | --- |
| `/` | Home: hero, projects, experience, skills, contact |
| `/projects/irok-goalkeeper` | IROK Goalkeeper (796 clicks) |
| `/projects/sinai-compass` | Sinai Compass (400 clicks) |
| `/projects/euphoria` | Euphoria (332 clicks) |
| `/projects/al-musabeh-nuts` | Al Musabeh Nuts (176 clicks) |

## Run locally

Requires [Bun](https://bun.sh) 1.1+ (or Node.js 20+ with npm).

```sh
bun install          # or: npm install
bun run dev          # http://localhost:8080 (or the port Vite prints)
```

## Production build and local preview

```sh
bun run build        # or: npm run build
bun run preview      # serves the production build locally
```

The build prerenders the five pages listed above to static HTML.

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository (this folder is the repository root).
2. In Vercel: **Add New → Project** and import the repository.
3. Settings (also set by `vercel.json`):
   - **Framework preset:** Other (Vercel detects the Nitro output automatically)
   - **Root directory:** `./`
   - **Install command:** `bun install`
   - **Build command:** `bun run build`
   - **Output directory:** leave empty. The build writes Vercel's Build Output API folder, `.vercel/output`, which Vercel uses directly (static pages in `.vercel/output/static`).
4. Click **Deploy**.

Or with the CLI:

```sh
npm i -g vercel
vercel           # preview deployment
vercel --prod    # production deployment
```

All four case-study URLs are static files, so opening them directly or refreshing works. Screenshots and the CV are served from `/evidence/*` and `/Nada_Murad_SEO_Specialist_CV.pdf`.

No environment variables or backend are required.

## Tests

```sh
bun run test
```

Checks the project order by clicks, the headline figures, and that every case-study URL resolves.
