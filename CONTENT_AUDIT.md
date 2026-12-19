# CONTENT_AUDIT.md — Source Verification & Editorial Audit

> Audit Date: 2026-12-19 | Auditor: Automated Implementation Pipeline
> Primary Source: `Resume_Source.pdf` (`Suvankar_resume1(20261219-095759).pdf`)
> Supplemental Source: GitHub account `https://github.com/suvankar11223` (23 public repositories)

## 1. Identity & Profile Source-to-Claim Map

| Field | Verified Value | Source | Notes / Discrepancies |
|---|---|---|---|
| **Display Name** | Suvankar Nayak | `Resume_Source.pdf` | Exact match |
| **Email** | `suvankarnayak207@gmail.com` | `Resume_Source.pdf` | Exposed as `mailto:` link only |
| **Phone** | `+91 9039559698` | `Resume_Source.pdf` | Intentionally omitted from homepage per `DESIGN.md` (present in downloadable `resume.pdf`) |
| **GitHub Profile** | `https://github.com/suvankar11223` | Connected GitHub API (`HTTP 200`) | Résumé header prints `github.com/suvankar-nayak`, which returned **`HTTP 404`** when checked. Portfolio uses verified `suvankar11223`. Résumé PDF is preserved unmodified. |
| **LinkedIn** | `https://www.linkedin.com/in/suvankar-nayak-b40720295` | `Resume_Source.pdf` | Automated HTTP check returned `999` (LinkedIn bot-blocking status); URL preserved as printed. |
| **Education** | Vellore Institute of Technology, Bhopal — Electronics and Telecommunication Engineering | `Resume_Source.pdf` | **CGPA: 8.0/10.0**. No graduation year is printed on the résumé; none is inferred or displayed. |
| **Experience** | Judge India Solutions — Backend System Intern (`May 2026`) | `Resume_Source.pdf` | Only `May 2026` is listed; no end date is inferred. Tech stack: Angular 22, OpenLayers, Geoserver, FastAPI, Spring Boot, PostgreSQL/PostGIS, ActiveMQ, WebSocket/STOMP. No proprietary or defence-sensitive details or screenshots included. |
| **Certifications** | Applied Machine Learning in Python (Univ. of Michigan / Coursera, Jan 2026); Java (Basic) (HackerRank, Dec 2025); Gemini Certified University Student (Google for Education, Nov 2025) | `Resume_Source.pdf` | Exact titles, issuers, and dates preserved. |

## 2. Featured Projects & URL Verification

| # | Project | Repository | Live Demo URL | HTTP Status (2026-12-19) | Editorial Positioning & Limitations |
|---|---|---|---|---|---|
| 01 | **Staywise** | `suvankar11223/AI-ROOM-PREDICTOR` | `https://staywise-ui.vercel.app` | `200 OK` | Room-type classification (3 classes) on 48,895 records from the 2019 NYC Airbnb snapshot. Host-grouped 70/30 holdout (`GroupShuffleSplit`), two HistGradientBoosting modes (8/10 features), sigmoid calibration. 85.22% / 85.59% accuracy, 70.28% / 70.38% macro F1, 28.84% shared-room recall. Explicitly NOT rental price forecasting or current market prediction. |
| 02 | **Koyoki Kombat** | `suvankar11223/koyoki-` | `https://koyoki-release.vercel.app` (API: `https://koyoki.onrender.com/health`) | `200 OK` (frontend `932 ms`, API `640 ms` warm; initial cold start timed out at 25 s) | Multi-agent roast-battle game pairing a Next.js 16 arcade UI with a FastAPI orchestration service (OpenRouter + Groq), ModelRegistry with locked cost-tier fallbacks, untrusted-data prompt fencing, sliding-window rate limits, and bounded TTL match eviction. CI tests (40 pytest, 8 JS contract, 6 Playwright E2E) run in `MOCK_MODE=true`. |
| 03 | **Mental Health Pulse** | `suvankar11223/Dimaag-ki-shakti-jaano` | `https://mental-health-pulse.vercel.app` | `200 OK` | Single-origin FastAPI + scikit-learn statistical well-being score estimator from 12 habit inputs. Thread-safe loader, Pydantic validation, sliding-window rate limiting, `/health/live` & `/health/ready` probes, non-root Docker, CI/CD. Explicitly labeled as an educational statistical estimate, NOT medical diagnosis or clinical advice. |
| 04 | **ClearThread** *(Supplementary)* | `suvankar11223/Comment-toxicity` | `https://comment-toxicity.netlify.app/` | **`401 Unauthorized`** (Not linked as Live Demo) | Hybrid 6-label toxicity moderation platform (Next.js 15 + FastAPI, 170k-feature Word+Char TF-IDF + Keras BiLSTM ensemble). Evaluated on 3,000 scored Jigsaw test comments (`0.9596` binary accuracy, `0.9785` macro ROC-AUC, `0.5066` macro F1, `0.8902` toxic recall @ 0.50; rare `threat` class has only 8 positive samples). Review queue uses seeded `localStorage`, not an enterprise persistent database. Live demo omitted due to 401 status. |

## 3. Screenshot Provenance & Asset Plan

- **Staywise**: `docs/assets/staywise-predictor.png` fetched directly from `AI-ROOM-PREDICTOR` repository, cropped to desktop viewport and converted to optimized WebP (`public/images/projects/staywise.webp`).
- **Koyoki Kombat**: `public/gameplayverdict.png` fetched directly from `koyoki-` repository and converted to optimized WebP (`public/images/projects/koyoki.webp`, `1200×685`, `87.3 KB`). Shows live fighters, HP bars, roast speech bubble, AI Judge verdict card, and latency telemetry bar.
- **Mental Health Pulse**: README screenshot (`user-attachments/assets/9f452ad1-7f9b-4cc9-a9a1-9c02c87e144f`) fetched from `Dimaag-ki-shakti-jaano` README and converted to optimized WebP (`public/images/projects/mental-health-pulse.webp`).
- **ClearThread**: No screenshot asset exists in `Comment-toxicity` and the Netlify deployment returned `401`. Rendered with a custom-authored, clearly labeled **System Architecture & Ensemble Pipeline Schematic** (inline SVG) rather than a fabricated UI mockup.

## 4. Technical Architecture Decisions

1. **Framework**: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 (or v3.4+ stable) with React Server Components by default and static generation for `/`, `/work/[slug]`, `/about`, and `/lab`.
2. **3D Engine Decision (Direct `three` vs `@react-three/fiber`)**: Chose **direct `three`** inside a dynamically imported client component (`IntelligenceCoreCanvas.tsx`) with `ssr: false` / lazy intersection+idle trigger. Avoiding `@react-three/fiber`, `react-reconciler`, and `three-stdlib` eliminates React reconciler bundle overhead and gives direct lifecycle control over DPR clamping, event-driven/capped rendering, `webglcontextlost`, and deterministic geometry/material disposal.
3. **Zero-JS Resilience**: All navigation, hero copy, static SVG Intelligence Core fallback, project cards, case studies, `mailto:` contact, and `/resume.pdf` download render in initial HTML and work with JavaScript and WebGL completely disabled.
