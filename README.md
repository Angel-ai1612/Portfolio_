# Mohammed Abdul Rahman Portfolio

A light, liquid-glass developer portfolio built with React 18, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lenis, and Lucide React.

## Section Plan

| Section | Animation strategy |
| --- | --- |
| Hero | Ambient particles, spring entrance, magnetic CTAs, generative initials avatar, glass nav |
| Skills | Liquid-fill skill meters with spring reveal and glass cards |
| Projects | Cursor-tilt project cards, hover preview zoom, direct GitHub/live actions |
| Experience | Staggered timeline cards with soft spring motion |
| Contact | Recruiter-friendly glass panel with haptic buttons |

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

## Asset Recommendations

- Hero video prompt: `abstract sunlit liquid glass caustics, warm off-white studio, misty cyan refraction, gentle slow camera drift, airy, no dark background, seamless 12 second loop`.
- Project screenshots: add 16:10 screenshots to `public/projects/` and replace the generated preview panels inside `src/sections/Projects.jsx`.
- Texture prompt: `translucent glass membranes over morning light, pale cream, soft sage, electric cyan highlights, wet refraction, premium developer portfolio background`.

## Notes

- Motion respects `prefers-reduced-motion`.
- All contact/project links are populated from `src/data/portfolio.js`.
- Cards and buttons use reusable components in `src/components/`.
