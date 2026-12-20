# Mohammed Abdul Rahman Portfolio

A software engineering portfolio featuring web applications, backend APIs, and applied machine learning projects. The site uses React, Vite, Tailwind CSS, and Lucide icons.

Project entries include descriptions, technologies, source repositories, and live demos when available. Portfolio content and links are stored in `src/data/portfolio.js`.

## Install from the lockfile

For a fresh checkout or a reproducible dependency install, run `npm ci` from the repository root. It uses the committed `package-lock.json` and reports a mismatch if the manifest and lockfile disagree. Review dependency changes to both files together.

The development and preview scripts bind to `127.0.0.1`. Open the local URL printed by Vite on the same computer. If the default port is occupied, Vite may choose another port, so use the printed URL rather than assuming one.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy On Vercel

This is a Vite/React project. Vercel should use:

- Framework preset: `Vite`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

The repo must not contain a root `requirements.txt` unless it is a real Python dependency file. Vercel treats that filename as a Python project signal and will try to run `uv pip install`.

Deploy the generated `dist/` folder to Vercel, Netlify, Cloudflare Pages, or any static host.
