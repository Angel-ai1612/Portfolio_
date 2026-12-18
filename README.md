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

## Update portfolio content

Edit `src/data/portfolio.js` to update the exported `profile`, `skills` and `projects` data. Profile fields include contact links; project entries include `summary`, `tech`, `github` and `highlights`. Keep project claims and links grounded in the corresponding repository.

After editing, run `npm run build`, then `npm run preview` and open the printed local URL. Check that project cards render, longer text fits at mobile widths, and source/contact links point to the intended destinations. The preview binds to localhost as configured in `package.json`.
