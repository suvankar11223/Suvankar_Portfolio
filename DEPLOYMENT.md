# DEPLOYMENT.md — Static Export & Hosting Guide

This portfolio is configured with Next.js static export (`output: 'export'` in `next.config.ts`), producing a self-contained static site in `out/`.

## 1. Local Production Verification

```bash
npm ci
npm run typecheck
npm run lint
npm test
node --experimental-strip-types --test tests/unit/core-geometry.test.ts
npm run build
node scripts/serve-out.mjs
```

Open `http://127.0.0.1:3000` and verify `/`, `/work/staywise`, `/work/stockzi`, `/work/mental-health-pulse`, `/lab`, and `/resume.pdf`.

## 2. Deploying to Vercel (Free Tier)

1. Push this repository to GitHub (`suvankar11223`).
2. Import the repository in Vercel.
3. Framework Preset: **Next.js**.
4. Build Command: `npm run build` (outputs `out/`).
5. `vercel.json` automatically applies security headers and `Content-Type: application/pdf` on `/resume.pdf`.
6. Optional: set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to your canonical HTTPS domain so `sitemap.xml`, `robots.txt`, and `metadataBase` use the exact domain.

## 3. Alternative Static Hosts (GitHub Pages / Cloudflare Pages)

Upload the generated `out/` directory directly as the static publish directory. No Node.js server, database, or environment secrets are required at runtime.
