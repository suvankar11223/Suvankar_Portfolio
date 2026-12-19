# Suvankar Nayak — Engineering Portfolio

Static-first portfolio built with **Next.js 15 (App Router, `output: 'export'`)**, **TypeScript**, **Tailwind CSS v4**, and **Three.js** (progressively enhanced hero sculpture).

## Local Development & Verification

```bash
npm ci
npm run dev          # Local dev server
npm run typecheck    # Strict TypeScript check
npm run lint         # ESLint
npm test             # Content & résumé integrity tests (Vitest)
node --experimental-strip-types --test tests/unit/core-geometry.test.ts
npm run build        # Static export to out/
npm run test:e2e     # Playwright E2E suite against gzipped out/
```

## Editing Content

All profile details, skills, experience, and case studies live in typed data files:
- `src/content/profile.ts` — Identity, links, philosophy, skills, experience, education, certifications (`TODO(owner)` markers included for open confirmations).
- `src/content/projects.ts` — Case studies (`staywise`, `koyoki`, `mental-health-pulse`), verified metrics, architecture nodes, and screenshots.

## Dependencies

- `next`, `react`, `react-dom` — Static App Router framework.
- `three` — Named imports only in `src/three/core.ts`, dynamically loaded after `window.load` + 1.2s + `requestIdleCallback`.

## Measured Performance (Mobile Lighthouse, 3 Runs on `out/`)

| Metric | Measured |
|---|---|
| Performance | **96 / 99 / 100** (median 99) |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |
| LCP | **1.0 s** |
| CLS | **0.06** |
| Total Transfer (gzip) | **286 KiB** |
| 3D Chunk (gzip) | **123.3 KB** |

See [DEPLOYMENT.md](./DEPLOYMENT.md), [PERFORMANCE_REPORT.md](./PERFORMANCE_REPORT.md), [CONTENT_AUDIT.md](./CONTENT_AUDIT.md), and [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md).
