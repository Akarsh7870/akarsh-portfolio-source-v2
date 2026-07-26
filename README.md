# Akarsh Oraganti — Portfolio

A premium, animated portfolio built with React, Vite, Tailwind CSS, Framer Motion, and GSAP.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Editing content

All copy (name, roles, stats, skills, experience, projects) lives in one file:
`src/data/content.js`. Edit that file and rebuild — no need to touch components.

To swap the resume PDF, replace `public/resume.pdf` with your updated file
(keep the same filename) and rebuild.

## Deploy — Vercel (recommended, easiest for this stack)

1. Push this project to a GitHub repo.
2. Go to vercel.com → New Project → Import your GitHub repo.
3. Vercel auto-detects Vite. Leave defaults (Build Command: `npm run build`,
   Output Directory: `dist`) → Deploy.
4. You'll get a live URL like `your-project.vercel.app` in about a minute.

## Deploy — GitHub Pages (via included GitHub Actions workflow)

1. Push this project to a GitHub repo (e.g. `portfolio`).
2. Repo → Settings → Pages → under "Build and deployment", set **Source** to
   **GitHub Actions**.
3. Push to `main` — the included workflow (`.github/workflows/deploy.yml`)
   builds and deploys automatically.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.
