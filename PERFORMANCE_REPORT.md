# PERFORMANCE_REPORT.md — Measured Bundle & Lighthouse Audit

> Measurement Date: 2026-12-20 | Target: Static export (`out/`) served with gzip compression via `node scripts/serve-out.mjs` on `http://127.0.0.1:3000/`

## 1. Bundle & Asset Sizes (Gzipped)

| Asset / Chunk | Raw Size | Gzipped Size | Notes |
|---|---:|---:|---|
| Next.js Shared Runtime (`255`, `4bd1b696`, etc.) | — | 103.0 KB | Next.js 15.5 + React 19 baseline |
| `/` First Load JS (excl. 3D) | — | **117.0 KB** | `5.56 KB` `/` page + shared runtime |
| 3D Dynamic Chunks (`three` + `core.ts`) | 488.0 KB | **120.4 KB** | Loaded only after `window.load` + 1.2s + `requestIdleCallback` |
| Fonts (4 local Latin `.woff2` files) | 79.4 KB | ~79.4 KB | Space Grotesk (preloaded), Geist, IBM Plex Mono 400/500 |
| Project Screenshots (2 WebP files) | 63.7 KB | ~63.7 KB | `staywise.webp` (41.8 KB), `mental-health-pulse.webp` (21.9 KB) |

## 2. Controlled Lighthouse Mobile Audits (3 Runs)

Executed with Lighthouse `13.9.1` against Playwright Chromium (`161.0.8219.4`) using `--headless=new --no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`.

| Run | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Total Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Run 1 | 86 | 100 | 100 | 100 | 0.9 s | 0.059 | 520 ms | 256 KiB |
| Run 2 | 96 | 100 | 100 | 100 | 1.2 s | 0.059 | 190 ms | 256 KiB |
| Run 3 | 89 | 100 | 100 | 100 | 0.9 s | 0.059 | 410 ms | 256 KiB |
| **Median** | **89** | **100** | **100** | **100** | **0.9 s** | **0.059** | **410 ms** | **256 KiB** |

## 3. Budget Notes & Unmeasured Items

- **3D Chunk**: `120.4 KB` gzipped (within `≤ 125 KB`).
- **Total Transfer**: `256 KiB` (within `≤ 350 KB`).
- **Accessibility / Best Practices / SEO**: `100 / 100 / 100`.
- **LCP / CLS**: `0.9–1.2 s` / `0.059` (within `≤ 2.5s` / `≤ 0.1`).
- **Mobile Performance / TBT**: Median `89` (range `86–96`, TBT `190–520 ms`). Under 4x CPU throttling with SwiftShader software WebGL, continuous 3D morphing initialized at `load + 1.2s` overlaps Lighthouse's TBT measurement window.
- **Not Measured**: Real-GPU frame rate and real-user CrUX field metrics.
