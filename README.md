# Mohammed Abdul Rahman Portfolio

A software engineering portfolio featuring web applications, backend APIs, and applied machine learning projects. The site uses React, Vite, Tailwind CSS, and Lucide icons.

Project entries include descriptions, technologies, source repositories, and live demos when available. Portfolio content and links are stored in `src/data/portfolio.js`.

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
