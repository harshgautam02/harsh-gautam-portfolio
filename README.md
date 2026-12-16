# Harsh Gautam's portfolio

Portfolio website for Harsh Gautam, generated with FolioForge. It is a standalone [Vite](https://vite.dev) + React + TypeScript project — it does not depend on FolioForge to run.

## Getting started

```bash
npm install
npm run dev        # start a local dev server
npm run build      # production build into dist/
npm run preview    # preview the production build
```

Requires Node.js 18.18 or newer.

## Editing your content

- Text, projects, links and section order live in `src/data/portfolio.json` (`content`).
- Colours, fonts and layout settings live in the same file (`design`).
- Template code is in `src/portfolio/` and styles are in `src/portfolio/portfolio.css`.
- Images go in `public/images/` and are referenced as `images/<file>`.
- The downloadable/viewable resume is `public/assets/harsh-gautam-resume.pdf`; update `resumeDownloadUrl` in `src/data/portfolio.json` when replacing it.

## Deploying

The build output in `dist/` is a static site (relative asset paths), so it works on any static host.

- **Vercel / Netlify / Cloudflare Pages:** import the repository; build command `npm run build`, output directory `dist`.
- **GitHub Pages:** run `npm run build` and publish the `dist` folder (for example with the `gh-pages` branch or a GitHub Action).

No API keys or secrets are required or included.
