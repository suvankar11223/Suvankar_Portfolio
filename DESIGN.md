# DESIGN.md — Suvankar Nayak Portfolio

> Version: 1.0 | Date: 2026-12-19 | Status: approved design specification / preimplementation
> Creative direction: Engineering Studio × Digital Laboratory | Theme: warm light | Motion: balanced
> Core invariant: **the portfolio must work immediately and completely without JavaScript, WebGL, third-party APIs, or remote fonts for essential recruiter paths wherever browser capabilities permit**. Static HTML links, descriptions, and résumé download must never depend on a canvas.

## 1. Product purpose and operating principles

Build a distinctive, high-end, **static-first** personal portfolio for Suvankar Nayak, emphasizing software engineering, full-stack development, backend systems and applied AI/ML. The target audience is recruiters, technical interviewers, founders, and engineering managers. The top priority is fast reliable information access; the Three.js object is a progressive enhancement, not a gatekeeper.

The portfolio must answer within seconds: (a) who is this developer, (b) what has he built, (c) how does he engineer systems, (d) how can I inspect code, and (e) how can I contact him? No loading splash, mandatory animation, unnecessary sign-in, remote database, AI inference, or live finance API.

### Mandatory quality hierarchy
1. Correct and verifiable identity/credentials.
2. Content clarity, usable navigation, résumé access, project evidence.
3. Load reliability, network resilience, accessibility, responsive behavior.
4. Visual polish, distinctive typography, polished interactions.
5. Decorative Three.js effects, only when budget allows.

## 2. Source of truth and content verification

Primary: uploaded `Suvankar_resume1(20261219-095759).pdf` (copy saved as `Resume_Source.pdf` in the optional deliverable package; use the original exact user-provided PDF as the actual public download). Supplemental: GitHub owner `suvankar11223`, especially project README + code. Cite links in content data; don't invent live availability, traffic, employment dates, impact numbers, metrics, or claimed ownership. Do not expose phone number directly on homepage by default; it is already in résumé.

### Verified profile fields (résumé dated December 19, 2026)
- Display name: **Suvankar Nayak**.
- Role framing: **Software Engineer / Full-Stack & Applied ML Developer** (positioning, not formal job title).
- Public email: `suvankarnayak207@gmail.com`.
- GitHub profile to use: **https://github.com/suvankar11223** — connected GitHub account nickname verified. Résumé header instead links to `github.com/suvankar-nayak`; treat that as an inconsistency and **do not substitute it for the verified connected account without an explicit check**.
- LinkedIn (as printed in résumé): https://www.linkedin.com/in/suvankar-nayak-b40720295 (verify redirect/resolution before publishing).
- Education: Vellore Institute of Technology, Bhopal, Electronics and Telecommunication Engineering. Résumé CGPA **8.0/10.0**; no year displayed in résumé, so don't present a graduation year as sourced from it.
- Experience: Judge India Solutions — Backend System Intern, listed **May 2026**; do not invent an end date or exact responsibility attribution beyond verifiable records.
- Technical skills: JavaScript, TypeScript, Python, basic Java, React, Next.js, Tailwind CSS, Node.js, FastAPI, REST APIs, MongoDB, SQL, scikit-learn, Pandas, Docker, GitHub Actions, CI/CD, Git, Postman, OAuth, JWT.
- Certifications: University of Michigan/Coursera Applied Machine Learning in Python (Jan 2026); HackerRank Java (Basic) (Dec 2025); Google for Education Gemini Certified University Student (Nov 2025).

### Content cards and editorial order
1. **Staywise — NYC Airbnb Room Type Predictor**. Repo: https://github.com/suvankar11223/AI-ROOM-PREDICTOR. Live URL declared by repo: https://staywise-ui.vercel.app; test health independently; use accessible screenshot instead of live embed. Resume reports NYC dataset 48,895 records, 8-/10-feature versioned HistGradientBoosting pipelines, host-grouped holdout, >85% accuracy and ~70% macro F1 on unseen hosts. Repo README explicitly limits evaluation to the 2019 NYC snapshot and warns against interpreting this as market or price prediction. Present *measured figures with dataset context*; no bogus live model demo in the portfolio.
2. **Stockzi — Market Intelligence Platform**. Repo: https://github.com/suvankar11223/Stockzi. Repo lists https://stockzi.vercel.app as homepage; verify live status. Next.js, TS, MongoDB Atlas, Better Auth, Inngest, TradingView, Finnhub, Gemini. Do not execute finance or Gemini API calls from portfolio.
3. **Mental Health Pulse — Student Well-being Estimate**. Repo: https://github.com/suvankar11223/Dimaag-ki-shakti-jaano. Repo lists https://mental-health-pulse.vercel.app; verify. FastAPI, scikit-learn, Pydantic, Docker, CI. Clearly label as educational statistical estimate, *not medical diagnosis or advice*. Avoid health claims about individuals.
4. **ClearThread — Comment Moderation** (supplementary featured engineering case). Repo: https://github.com/suvankar11223/Comment-toxicity. Hybrid Keras BiLSTM and TF-IDF model, FastAPI + Next.js, human moderation; README describes seeded localStorage queue and reports benchmark results, so don't imply persistent production moderation at scale.

Do not auto-feature every repository. Provide an optional `More work` index with only verified projects and links. Prefer authentic screenshot assets from repositories, with permission/licensing awareness; optimize and self-host cropped assets, retain alt text. Never use generic illustration as proof of a shipped interface.

## 3. Design personality and visual system

**Voice:** curious, deliberate, credible, accessible, technical but not pompous. Reject 'revolutionary', 'passionate visionary', 'AI-powered everything', artificial recruiter bait. Preferred hero headline: **“I build software that thinks.”** Subheading must honestly cover applied ML, backend and full-stack products. A second, more literal descriptor next to the headline: **“Software engineer · Full-stack systems · Applied machine learning.”** Plain-English supporting body, short and specific.

**Colors (CSS vars):**
- `--bg: #F5F4EF` warm paper background
- `--fg: #181A18` carbon ink / default primary text
- `--muted: #656A64` captions and secondary body
- `--rule: #DADCD5` grid separators
- `--surface: #FFFFFF` screenshots / content fields
- `--accent: #D64B29` vermilion; not sole indicator of state
- `--dark-surface: #181A18` contact/footer feature
- `--focus: #145A76` highly visible focus ring

Color proportions ~80% neutrals, ~15% dark typography, <=5% accent. Color contrast must be validated for actual text sizes; do not use vermilion on paper for small text unless WCAG AA contrast is met. No gradients, neon, glassmorphism, purple, generic pills, faux terminal fetish, or gratuitous blur.

**Type:** Prefer locally hosted/subsetted variable **Space Grotesk** for headlines, **Geist** for body, and **IBM Plex Mono** for diagrams/labels. If total font cost or licensing limits would harm speed, reduce to one variable sans + system monospace. Preload only critical WOFF2 latin subset used above fold, `font-display: swap` or `optional` depending on stability, text must display with system fonts. Responsive hero scale `clamp(3rem, 7.5vw, 7.5rem)` with line-height ~0.98–1.06; body 16–18px; mono 11–13px; editorial line-length about 60–75ch.

**Grid:** max content width ~1260px, desktop 12-column grid, generous asymmetric whitespace, baseline rhythm 8px with 4px fine control. At 1440px horizontal margin 64–80px, at mobile 20–24px. Section spacing ~100–160px desktop and 64–96px mobile. Grid lines, fig numbers, object labels are intentional visual grammar. Large, real screenshot-driven project areas are more important than visual gimmicks.

## 4. Page and route architecture

- `/` Homepage: compact navigation; visible hero immediately; selected projects (first section reached with a natural short scroll); experience; capabilities; lab teaser; about preview; contact CTA/footer.
- `/work` Optional curated project index with straightforward filter (if enough projects justify it); may be homepage anchors initially to keep navigation compact.
- `/work/[slug]` Dedicated static, statically generated case studies for each verified featured project, each with a problem statement, own contributions, architecture diagram, technical decisions, measurable evidence with source context, limitations, screenshot, demo link when verified, GitHub link, and other work navigation.
- `/lab` Optional lightweight browser-only experiments; can ship as one excellent interactive view rather than multiple weak widgets; must not block core pages.
- `/about` Person, education, experience, interests, selected credentials.
- `/resume.pdf` A directly downloadable existing résumé PDF served from `/public/resume.pdf`; same accessible link appears in header and footer.
- Static anchors `#work`, `#about`, `#contact`; links must be real anchors and usable without JS.
- Custom graceful 404 and error boundaries as necessary; no route should white-screen on canvas exceptions.

### Header / navigation
Logo: `SN.` as typographic mark; text links `Work`, `About`, `Lab` (only when shipped), `Contact`, external `GitHub`, persistent `Résumé` action. Strong visible hover/keyboard focus. Prefer native HTML link list, CSS-only mobile nav if practical; if JS-enhanced menu, ensure the essential links still function before hydration. Sticky or softly persistent header; no opaque full-screen overlay blocking content.

### Hero
At left: eyebrow `SUVANKAR NAYAK / SOFTWARE ENGINEERING`, single clear headline, subheading, primary `Explore work`, secondary `Download résumé`. At right: framed procedural three.js intelligence core, with static optimized SVG fallback. In mobile layout, hero text first and interactive visual smaller/below; avoid shifting layout as component loads. Do **not** download Three.js until main content is readable and the canvas is near view/idle; interaction cannot block main thread on scroll. Render visible same-size static fallback immediately.

### Selected work
Editorial asymmetrical cards with one large screenshot at a time and alternate image/text arrangement. Project index number, category, actual tech tags, precise 1–2 sentence problem/solution, `View case study`, `Source code`, `Live demo` only when verified, never dead or placeholder links. Photos/graphics are self-hosted. No slow cross-origin iframes or auto-playing videos. First featured image prioritized and sized to prevent CLS.

### Experience
Judge India Solutions role with exact date syntax from resume, GIS+backend responsibilities, and tech stack. Never reveal sensitive/defence operational details, proprietary system specifics, or confidential screenshots. Mention verification boundary in case-study copy.

### Skills
4 restrained typeset groups: applied ML/data; frontend; backend/infrastructure; engineering practices. Only verified technologies, no skill bars or meaningless 95% proficiency badges. Skills linked to actual project evidence.

### Lab
Small, explainable interactive neural network schematic and/or a computational sculpture inspection view; original browser-only visual code, not real ML predictions. Use no API calls or pretrained models. Clearly mark any conceptual simulation as explanatory rather than production inference. If performance budget tight, one visualization only and no large charting library.

### About
Human copy describing software engineering focus and ECE education, real photo only if provided/authorized (fallback typographic portrait or motif), short personal interests only if confirmed. Don't invent hometown, current employer, availability, or address.

### Contact
Dark editorial footer, large straightforward `Have something worth building?` or equivalent, `mailto:suvankarnayak207@gmail.com`, GitHub, LinkedIn, PDF. Working `mailto:` fallback; no embedded third-party contact forms, analytics popups, trackers, or résumé gatekeeping.

## 5. Three.js design / finite-state behavior

The **Intelligence Core** is a purpose-built, small procedural parametric wireframe inspired by compact twisted torus geometry and engineering drafting diagrams. Visual language: carbon ink on warm paper, delicate orbital arcs, subtle vermilion locator dot. It must read as intentional generative sculpture, not a stock spinning globe or network wallpaper.

**Render rules:** only one active WebGL canvas, on hero, isolated in dynamically imported client component. Explicit `<canvas>` sizing and placeholder prevents layout shift. Clamp DPR to 1–1.5 on capable devices and to 1 on mobile, antialiasing configurable; no postprocessing, shadow maps, physically based materials, HDRI, environmental textures, physics, particle systems, skeletal animation, imported GLTF/GLB, or remote shaders. Favor buffer geometry, thin lines/instancing only if justified; memoize arrays, dispose geometries/materials/event subscriptions on unmount; handle `webglcontextlost`/`webglcontextrestored`, visibility change, reduced motion, and errors.

Animation: 12–24fps idle or event-driven frame invalidation; 60fps only during direct interaction on capable devices, and stop drawing when canvas is offscreen or tab hidden. Move or interpolate pointer-driven transform slightly (few degrees), no dramatic animation. Soft hover shift/expand and short click-to-morph between 2–3 lightweight states. If motion is reduced, show static sculpture and zero continual spin. Scroll effects optional with native IntersectionObserver, not custom scroll jacking.

**Graceful tiered fallback:**
- Tier A: reduced-motion / save-data / low device-memory / low hardware concurrency / narrow screen -> static SVG or extremely reduced geometry.
- Tier B: moderate capability -> capped DPR, low complexity, render-on-demand.
- Tier C: higher capability -> full sculpture with restrained interactivity.
Browser `navigator.deviceMemory` and related signals are hints only; use capability detection without depending on unsupported APIs.
- No WebGL support or failure -> static SVG automatically, full site remains usable.
- Asset/network failure -> existing static content, no blocking loader.

Implement only if the measured total benefit justifies incremental JS. It is acceptable to ship the static SVG alone on mobile and browsers with data saver enabled.

## 6. Motion and accessibility

Hover ~160–220ms; reveal ~400–550ms; layout transitions ~250–400ms; 3D morph ~700–1000ms. Use CSS transforms/opacity, not large filter blurs or layout thrashing. No page-wide smooth-scroll interference. All content appears instantly without JS; animation is an enhancement. Respect `prefers-reduced-motion`; provide alternative static output. WCAG 2.2 AA target, semantic headings, `<main>` and nav landmarks, skip link, 44×44px touch targets when feasible, clear visible focus, meaningful accessible names, semantic links instead of fake buttons, no autoplay flashing. Text over graphics must remain legible.

## 7. Performance, reliability and bundle contracts

**Definition:** one-click means cold navigation to a publicly accessible HTTPS URL on a common browser, instant visible text and working critical links, with no sign-in, delayed services, `npm dev`, API credentials, or user intervention.

### Objectives (verify on deployed origin, not marketing claims)
- Lighthouse Mobile Performance **≥ 90** on controlled production cold-run tests (stretch 95), Accessibility/SEO/Best Practices each ≥95; report scores honestly and repeat at least 3 times.
- CrUX/Core Web Vitals at 75th percentile: **LCP <2.5s, CLS <0.1, INP <200ms** where field data is available (if not, lab measurements only).
- Initial HTML usable with JS disabled. JavaScript for essential route navigation: **0 required**.
- Main above-the-fold content must load without executing the 3D chunk; aim initial route-specific client JS <90KB **compressed after transport, excluding framework/bootstrap if tool does not separate it**, and **incremental 3D compressed <120KB** as aspirational budgets; actual Next.js and three implementation may exceed, so measure and adjust rather than misreport. Hard cap combined *initially requested* JS <=200KB compressed whenever feasible; 3D chunk must not count toward initial request because it is deferred.
- Design aspiration total first-screen image payload ≤250KB, locally subsetted fonts ≤90KB on first view; verify in network panel. No 4K assets, autoplay videos, heavy screenshot carousels, excessive third-party scripts.
- Refrain from guaranteeing 60fps on all devices. No perpetual RAF when offscreen.
- URLs, mailto and PDF work when third-party services are down; project demos remain outbound links rather than imported dependencies.

### Implementation conventions
Use current stable Next.js App Router + TypeScript (verify current versions at build time), React Server Components by default; client islands only where needed; static generation whenever possible and deploy on Vercel's free-compatible static hosting. Tailwind CSS for layout primitives; CSS variables and authored components for signature design. Use **Three.js + React Three Fiber only when comparative bundle analysis warrants them**; direct Three.js can be lighter for a single sculptural scene; choose by measured outcome, not habitual stack preference. For motion, native CSS first, Framer Motion/GSAP only if justified (prefer neither by default). Use `next/image` with static sources, explicit sizes, and responsive AVIF/WebP; `next/font/local` for fonts only if weight/budget allows. Hero should not depend on remote fonts.

Don't install icons library for 5 icons if inline SVG suffices; avoid large UI component frameworks, full charting libraries, query clients, auth, analytics, backend, Redis, CMS, live GitHub API requests at page runtime, and third-party embeds. Build-time/local project data in typed files or MDX. No credentials in `NEXT_PUBLIC_*` or GitHub. Dependable Vercel static generation; don't require server actions for essential operations.

## 8. SEO, social and security

Unique descriptive titles/descriptions on all routes, correct canonical URLs once final domain exists, Open Graph image built at build time, accessible alt text, sitemap/robots, valid structured data for Person and CreativeWork only where supported by published facts, no fake rating, verified social links. Set sensible CSP compatible with self-hosted scripts and WebGL, secure external links `rel="noopener noreferrer"`, protect email from accidental exposure in source maps/analytics, no user-input data collection or tracking by default. Avoid disclosing full personal phone/address beyond uploaded resume. Ensure all copies and licenses permit use.

## 9. Acceptance tests and QA matrix

Required test matrix: Chrome, Firefox, Edge desktop; Safari/iOS if a test environment is available, Chromium Android viewport/emulation, 360px/390px/768px/1024px/1440px, keyboard-only, screen reader smoke test, 3G/Slow4G throttling, offline revisit when cached, JS disabled, WebGL disabled/context lost, low device-memory, reduced-motion, 200% zoom. Confirm cold load at production origin; nav, contact, and resume downloads; no broken image or project links, no unhandled exceptions, no hydration mismatches, no horizontal scroll, no CLS, no CPU/GPU leak after tab switch; validate server error/404. Use Playwright for navigation/contact/resume/interactions/basic visual regression, and Lighthouse CI for repeatable budgets. Fail build/PR when tests fail; report any not-tested platform as unverified.

### CI / Vercel
GitHub Actions: install lockfile dependencies, lint, typecheck, unit tests, Next production build, Playwright smoke tests, artifact retention for reports. Keep workflow compatible with free GitHub Actions and Vercel free tier. No environment secrets needed for baseline portfolio. Preview deployments on PR optional; production domain alias after proven successful preview. Do not assume deployed URL exists unless verified and clearly report status.

## 10. Delivery completeness

Release only when this checklist is satisfied:
- [ ] Identity and all outbound links verified.
- [ ] No unsupported project/education/employment claims.
- [ ] Primary resume PDF exactly matches latest attached file; served as local static file.
- [ ] Core page fully functional with JS/WebGL off.
- [ ] Accessible nav, projects, actual screenshot thumbnails, project case study pages, about, contact.
- [ ] Interactive sculpture progressively enhanced with static fallback.
- [ ] Browser error, WebGL context loss, reduced-motion and slow-network behavior tested.
- [ ] Production `npm run build`, typecheck, lint and Playwright pass.
- [ ] All performance budgets measured and recorded; regressions addressed, residual gaps declared.
- [ ] Vercel deployment verifies HTTP 200, project routes and PDF download; HTTPS links work.
- [ ] No blockers, fake demos, placeholder buttons, unverified claims or credentials.

## 11. Things expressly not allowed

Generic AI portfolio templates, purple neon or glass cards, homepage chatbot, live GitHub graph API calls on navigation, AI inference in portfolio, dynamic stock market widgets, mandatory 3D loading, huge GLTF assets, forced loader animations, fake contact forms, skill percentage bars, auto-playing video/audio, excessive scroll animations, third-party trackers, placeholders masquerading as deployed features, unverified internship dates/impact, or editing the source projects just to make the portfolio work.

## 12. Verification footnotes and editorial boundaries

- The source résumé lists `github.com/suvankar-nayak` in its header; connected GitHub identifies `suvankar11223`. Use `suvankar11223` as primary repository profile link and log discrepancy before publishing; do not rewrite the résumé PDF without consent.
- Résumé lists CGPA `8.0/10.0` even if prior materials differ; latest uploaded file governs this version.
- The project repositories' README and deployed-homepage metadata describe functionality but do not prove operational uptime at launch. Test all production links before release.
- Staywise is *room type classification* on historical records, not price prediction or real-time property forecasting.
- Mental Health Pulse is an educational score estimator, not medical guidance.
- ClearThread's seed data and localStorage limitation must remain visible where case study discusses moderation workflow.
- Do not publish proprietary GIS application screenshots, defense-sensitive context or internal employer data.

**Decision note:** This blueprint intentionally values a crisp, complete, static-first portfolio over a visually more elaborate but unreliable canvas-heavy experience. If a visual effect materially worsens loading, accessibility or recruiter comprehension, delete the effect.
