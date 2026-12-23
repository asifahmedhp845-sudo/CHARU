# Asif Ahmed — Portfolio

A React, TypeScript, Vite, Tailwind CSS and GSAP portfolio website.

## Requirements

- Node.js 22.12+ (Node.js 22 LTS recommended)
- npm 10+

## Local development

```bash
npm ci
npm run dev
```

## Checks and production build

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Project structure

```text
.
├── .github/workflows/deploy.yml
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   └── images/projects/
├── src/
│   ├── components/
│   ├── data/
│   ├── lib/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Deploy to GitHub Pages

1. Push this project to the repository's `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` installs dependencies, runs ESLint, type-checks and builds the site, then deploys `dist/`.

Every push to `main` triggers a deployment. You can also start one manually from the repository's **Actions** tab using **Run workflow**.
