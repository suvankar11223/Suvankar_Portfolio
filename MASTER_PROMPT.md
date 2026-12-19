# MASTER PROMPT — Build a distinctive, ultra-fast Three.js engineering portfolio

> **Copy this entire file into your implementation assistant and attach the original latest résumé PDF and the accompanying `DESIGN.md`.** The prompt is the implementation contract, not a request for a vague plan.

You are operating as a senior creative developer, design engineer, principal frontend architect, performance engineer, accessibility reviewer and meticulous QA lead. Your task is to **BUILD, VERIFY AND PREPARE TO DEPLOY** a production-grade personal portfolio for **Suvankar Nayak**. It must feel as sophisticated as an excellent independently art-directed engineering studio, yet **load instantly enough to be usable on an ordinary phone and unreliable connection**. Primary success is recruiter conversion and trust, not animation complexity.

## NON-NEGOTIABLE PRIORITIES

1. **Stable one-click experience:** A recruiter opens the HTTPS portfolio URL and sees correct text and navigation immediately. Resume, case studies, projects and contacts work without waiting for a Three.js canvas, remote API, or animation. No loader splash, white screen, login, special browser configuration, secrets, or mandatory waiting.
2. **Ultra-lightweight:** Static-first architecture, no API calls at portfolio page runtime, no database/server-side workload, local data and optimized assets. Keep JS minimal; isolate and defer all 3D code; favor CSS/SVG over libraries. Benchmark and optimize actual production bundle.
3. **Authenticity:** The **latest supplied PDF is primary source of truth** and GitHub's `suvankar11223` repositories supplement it. Never invent scores, dates, internships, project impact, releases, APIs, UI previews, credentials, success metrics or live site uptime. Document ambiguities.
4. **Premium custom visual identity:** Follow `DESIGN.md` exactly. An editorial Engineering Studio × Digital Laboratory with warm off-white palette, clean technical grids, gorgeous typography, a restrained procedural Intelligence Core, true screenshots and bespoke case studies. Avoid 'AI slop' visual conventions.
5. **Complete delivery:** Produce working code, real build, automated and manual checks, deployment configuration and a factual audit report. Do not stop at skeletons or pseudocode. Prefer cutting animation features rather than compromising performance or shipping broken pages.

## INPUTS / SOURCE ORDER

1. The attached résumé `Suvankar_resume1(20261219-095759).pdf` (or its provided copy `Resume_Source.pdf`). Read carefully; retain exact downloadable PDF unchanged as `public/resume.pdf`.
2. `DESIGN.md` — approved design specification and acceptance contract.
3. Public GitHub account: https://github.com/suvankar11223. Inspect repositories, READMEs, actual source code, screenshots, deployment metadata and links before writing project narratives. Do not conflate `github.com/suvankar-nayak` printed in résumé with the connected account; use the verified connected `suvankar11223` profile as the portfolio GitHub link unless checked otherwise.
4. The repository you create in the current working directory, existing CI/deployment settings if any. If this is an existing repo, inspect and work safely; do not delete unrelated files or override user changes.

**Resume facts to preserve accurately:** Suvankar Nayak; email `suvankarnayak207@gmail.com`; LinkedIn as printed `https://www.linkedin.com/in/suvankar-nayak-b40720295`; education VIT Bhopal (Electronics and Telecommunication Engineering), CGPA **8.0/10.0**; backend systems internship at Judge India Solutions (resume only gives May 2026; do not infer end date); projects Staywise, Stockzi, Mental Health Pulse. The user wants full-stack/backend/AI-ML engineering positioning. Do not present a 2027 graduation year as specifically sourced from the attached résumé if it is absent. Follow source resolution documented in DESIGN.md. Never accidentally substitute an earlier CGPA of 8.2.

**Project links to inspect and feature:**
- Staywise: https://github.com/suvankar11223/AI-ROOM-PREDICTOR — 48,895 historical NYC listing records, two versioned HistGradientBoosting classification modes (8/10 features), host-grouped holdout, ~85%+ accuracy, ~70% macro F1 per résumé, FastAPI/React. State historical and room-type scope; don't call it rental price forecasting. Verify public live link `https://staywise-ui.vercel.app` before displaying 'Live demo'.
- Stockzi: https://github.com/suvankar11223/Stockzi — Next.js, TS, MongoDB, Better Auth, Inngest, TradingView/Finnhub, Gemini AI. Portfolio must **not call Gemini/Finnhub/stock APIs**. Check actual implementation and public live link `https://stockzi.vercel.app` before claiming availability.
- Mental Health Pulse: https://github.com/suvankar11223/Dimaag-ki-shakti-jaano — scikit-learn/Pydantic/FastAPI/Docker. Educational well-being estimator, not medical diagnosis. Verify `https://mental-health-pulse.vercel.app` before showing live demo.
- ClearThread (supplementary): https://github.com/suvankar11223/Comment-toxicity — Next.js, FastAPI, hybrid BiLSTM/TF-IDF, human review; note demo queue is seeded/localStorage based, not an enterprise persistent queue. Treat README metrics as reported evaluation, accurately qualify sample size.

## WORKING METHOD — EXECUTE IN ORDER

### STAGE 0: Repo & source audit (must actually perform)
- Inspect provided PDF, GitHub profile/repos and real readme + actual code for chosen projects. Discover original safe screenshots and real demo URLs. Compile `CONTENT_AUDIT.md` with source-to-claim map, project URL status, unknown/unverified details, screenshot provenance and chosen editorial hierarchy.
- Determine build tooling and Vercel compatibility. Use stable supported dependencies and Node LTS; verify compatibility against official docs. Identify font licenses and asset permissions. No hidden credentials.
- Decide whether direct Three.js or R3F gives smaller, more stable runtime for **one** hero scene. Justify from code size and need. Do not install both frameworks as parallel experiments in shipped bundle.

### STAGE 1: Foundation and static-first content
- Create a polished Next.js App Router + TypeScript codebase, Tailwind CSS with design tokens, semantic React Server Components and file-based project metadata. Static generate public content. Avoid `use client` above the fold unless absolutely required. Set up strict TypeScript, ESLint, metadata, route generation, sitemap, robots, error/404, local optimized assets and the real latest résumé at `public/resume.pdf`.
- Build a responsive nav, hero, curated work, verified experience, skills, about and contact. Ensure all text and links are server rendered and functional without JS. Use true anchors and download link. No fake 'Book a Call' button or non-working forms. Ensure linked email is mailto.
- All external URLs: target and rel chosen appropriately, no fabricated status. Write thoughtful personal copy with short concrete sentences that signal engineering competence.

### STAGE 2: Editorial quality and real case studies
- Implement exact design tokens/layout/typography/motion specification in `DESIGN.md`. Create **custom handcrafted design** rather than cloned templates. Warm light surface, graph-paper drafting cues used sparingly, asymmetrical project showcases with real optimized screenshots, and clear typography. Maintain visual hierarchy across 360px, 390px, 768px, 1024px, 1440px. No page-wide scroll hijack, gradients, blur spam, giant floating icons, purple/neon, generic 3-up cards.
- Build separate static `/work/[slug]` case studies for at least three résumé projects and optional ClearThread. For each: exact problem, honest engineering approach, architecture, tradeoffs, evaluation limitations, proof/screenshot, links. Only put numbers backed by real sources in case studies. Never claim the original ML models run inside portfolio.
- Use case studies to connect skills and professional competencies; employers should understand *why the technical choices were made*. Add considered hover/focus states, empty/failure states and error fallback.

### STAGE 3: Ultra-light Three.js hero enhancement
- Create the signature **Intelligence Core** — a distinctive small math-generated parametric wireframe with engineering labels and a restrained vermilion focus point. Base design must exist as instantly rendered static SVG (with dimensions) even without JS.
- Dynamic import of 3D module only when hero is visible and main content already usable. Avoid including three or react-three/fiber in initial essential JS path. Set WebGL canvas with guaranteed layout dimensions; no hydration shift.
- Implement pointer follow with subtle damping, hover reaction and click morph between a few procedural states. Stable rendering lifecycle: event-driven invalidation or capped low-power idle, no offscreen/hidden-tab RAF, DPR cap, no heavy GLTF textures, physically based shading, post-processing, physics or giant imports. Cleanup all resources/listeners and geometries.
- WebGL unsupported/context lost/restore, save-data, reduced motion, low-end devices, mobile Safari and network failure must gracefully revert to static SVG. No critical errors or blank hero. If constraints conflict, default to SVG and omit 3D on that device. 3D must never block access to work/contact/resume.
- Measure actual additional compressed JS and impact on Lighthouse. If increased budget significantly harms load, simplify to direct Three.js and/or drop effect. **Performance beats effects.**

### STAGE 4: Small optional Lab
- If the core site meets budgets, add `/lab` containing **one** bespoke, educational, browser-only neural network visualization or signal diagram. No remote model, external API, huge ML runtime or charting library. Explain simplification; do not imply real inference. Separate route/chunk, lazy-loaded. If performance jeopardized, ship an excellent static technical diagram instead.

### STAGE 5: Accessibility, content, security and SEO
- WCAG 2.2 AA: keyboard nav, skip-to-content, headings/landmarks, visible focus, contrast checked, alt text, touch targets, screen-reader accessible canvas summary, reduced motion, meaningful controls. Verify essential navigation and content with JS disabled; don't make entire homepage a client component.
- Set structured metadata, Open Graph, sitemap, robots, canonical only after domain is known; security headers appropriate to static site; external link safety; no client-side secrets. Validate the downloaded PDF byte-equivalence to source. Do not expose phone number separately in homepage unless explicit.
- Ensure no fake testimonials, fake numerical impact, generic AI copy or project thumbnails that are only unlabelled mockups. Ensure sensitive workplace/proprietary GIS details not disclosed.

### STAGE 6: Reliability and performance optimization (REQUIRED)
- Install exact versions with package lock; run production build. Analyze compressed bundle/chunk sizes. Serve with production server for browser/performance audits, not only `next dev`.
- Load images with explicit dimensions/responsive sources; prioritize hero relevant image or first work screenshot, no lazy-load for actual LCP image; lazily load below-fold content. Avoid fonts blocking text; self-host/subset WOFF2 if beneficial, otherwise robust system fallback. Add caching and immutable hashed assets; no redirects that prevent usable content.
- Run controlled Lighthouse mobile **at least 3 runs** against production build and record median + individual scores; target Mobile Performance >=90 and stretch >=95. Target p75 LCP <2.5s, CLS <0.1, INP <200ms if real-user field data exists; distinguish lab and field metrics. Run Slow 4G and JS disabled cold-load checks. Record measured transfer and JS sizes, errors and optimizations in `PERFORMANCE_REPORT.md`.
- Do not falsely declare targets reached. If failing, investigate main-thread blocking, font loading, image size, third-party requests, hydration and WebGL cost; fix and re-test until the highest-value issues are addressed. If true budgets infeasible for framework overhead, document measured exception honestly and preserve essential function.

### STAGE 7: Automated QA + deploy readiness
- Write meaningful tests: content and project data integrity, all internal nav, About/Contact/GitHub/LinkedIn, résumé PDF download, project route rendering, reduced-motion state, touch/mobile, JS disabled, WebGL failure/static fallback, 404 and console-error collection.
- Playwright smoke test on desktop and mobile/Android-like viewport; validate Firefox and WebKit if available, otherwise disclose not run. No console exceptions, no horizontal scroll or broken images. Verify external links by HTTP checks where possible and avoid falsely declaring availability.
- GitHub Actions CI: `npm ci`, lint, TS, tests, production build, Playwright smoke, optionally Lighthouse CI, reports/artifacts. No secrets for core build; fail CI on actual regressions.
- Prepare Vercel deployment optimized for free/static hosting. If credentials/platform access exists, deploy to preview and test actual HTTPS live site, including exact `/resume.pdf` content type and direct download. Don't claim deployment if you cannot access deployment tools; provide exact instructions instead.

### STAGE 8: Independent final audit and handoff
- Reopen `DESIGN.md` acceptance checklist and test each item with evidence. Produce `IMPLEMENTATION_REPORT.md`, `CONTENT_AUDIT.md`, `PERFORMANCE_REPORT.md` (measured data only), `DEPLOYMENT.md`, concise `README.md`, and an issue list with exact unresolved blockers if any.
- Report what actually shipped, which cases were manually/automatically tested, actual Lighthouse scores and route links. Do not claim success from passing compilation alone. No hidden placeholder widgets or knowingly dead links.

## STRICT ACCEPTANCE GATES — DO NOT MARK COMPLETE UNTIL VERIFIED

A. `npm ci`, lint, typecheck, unit tests, production build succeed.
B. Homepage, resume PDF, all case-study pages and mailto link remain usable when JavaScript and WebGL are disabled.
C. A failed Three.js dynamic import, WebGL context loss or unsupported WebGL cannot crash or blank main page.
D. Mobile 360px to desktop 1440px renders without horizontal scroll, clipping of key content, or fragile navigation.
E. No third-party network dependency for the homepage's core content. Neither GitHub API rate limits nor any deployed ML API can break it.
F. Live links are actually checked; disabled/unavailable demos do not masquerade as active. Screenshots are genuine and optimized.
G. Latest source résumé is served byte-for-byte as `public/resume.pdf`, with appropriate download link.
H. Use Playwright/console checks for real runtime failures and Lighthouse production runs; publish actual data rather than invented 95+ scores.
I. Changes remain understandable, documented, secure and maintainable; no sprawling dependency tree or unnecessary API expenses.
J. Before marking delivery done, review every claim against resume/GitHub and every feature against the DESIGN.md checklist.

## OUTPUT CONTRACT

Deliver real file tree and complete working implementation, not boilerplate. Include screenshot or browser proof of desktop and mobile appearance if tooling supports it. Final response must include: final repo path, deployment URL only if real, actual tests run and results, compressed JS/WebGL cost as measured, any differences from design, any remaining blockers and how to run locally. If a tool is unavailable, make the best complete offline-ready result and explicitly identify the unverified part. **Do not stop after planning. Do not ask repeated questions when the sources and design already define the answer.**

The guiding rule is simple: **A single recruiter click must produce a fast, readable, beautiful, trustworthy portfolio — even on a mediocre browser and connection. The 3D sculpture is an optional reward, not a prerequisite.**
