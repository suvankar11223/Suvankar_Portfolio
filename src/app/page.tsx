import Image from "next/image";
import Link from "next/link";
import { BuildTimeline } from "@/components/BuildTimeline";
import { IntelligenceCore } from "@/components/IntelligenceCore";
import { LabGradientDescent } from "@/components/LabGradientDescent";
import { LabSignalPropagation } from "@/components/LabSignalPropagation";
import { TechLayerExplorer } from "@/components/TechLayerExplorer";
import { PROFILE, SITE_CONFIG } from "@/content/profile";
import { PROJECTS } from "@/content/projects";

export default function HomePage() {
  const [staywise, koyoki, pulse] = PROJECTS;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    email: `mailto:${SITE_CONFIG.email}`,
    url: SITE_CONFIG.githubUrl,
    sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.linkedinUrl],
    jobTitle: PROFILE.roleLine,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.institution,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. INTRODUCTION (HERO) */}
      <section className="border-b border-[var(--grid)] pt-8 pb-16 md:py-24 lg:py-28">
        <div className="container-editorial">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
                {PROFILE.name} · {PROFILE.roleLine}
              </p>
              <h1 className="hero-headline font-display mt-5 text-[var(--carbon)]">
                {PROFILE.headline}
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--graphite)] sm:text-lg">
                {PROFILE.heroSupport}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="group inline-flex min-h-[44px] items-center gap-2 bg-[var(--carbon)] px-6 py-3 font-mono text-xs uppercase tracking-[0.08em] text-[var(--paper)] transition-colors duration-200 hover:bg-[var(--vermilion)]"
                >
                  <span>Explore selected work</span>
                  <span
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
                <a
                  href={SITE_CONFIG.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--carbon)] px-6 py-3 font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)] transition-colors duration-200 hover:bg-[var(--carbon)] hover:text-[var(--paper)]"
                >
                  <span>View résumé</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <IntelligenceCore />
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--grid)] pt-5 font-mono text-[11px] uppercase tracking-[0.08em]">
            {SITE_CONFIG.availableForOpportunities ? (
              <div className="flex items-center gap-2.5 text-[var(--carbon)]">
                <span
                  className="status-dot inline-block h-2 w-2 bg-[var(--vermilion)]"
                  aria-hidden="true"
                />
                <span>AVAILABLE FOR OPPORTUNITIES</span>
              </div>
            ) : (
              <span />
            )}
            <a href="#work" className="text-[var(--graphite)] hover:text-[var(--carbon)]">
              SCROLL TO WORK ↓
            </a>
          </div>
        </div>
      </section>

      {/* 2. SELECTED WORK + BUILD TIMELINE */}
      <section id="work" className="border-b border-[var(--grid)] py-20 md:py-32">
        <div className="container-editorial">
          <div className="border-b border-[var(--grid)] pb-8">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
              01 — Selected Work
            </p>
            <h2 className="section-h2 font-display mt-3 text-[var(--carbon)]">
              From ideas to systems.
            </h2>
          </div>

          <BuildTimeline />

          {/* 01 STAYWISE */}
          <article className="border-b border-[var(--grid)] py-16 md:py-24">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                {staywise.screenshot ? (
                  <Link
                    href={`/work/${staywise.slug}`}
                    className="block overflow-hidden border border-[var(--grid)] bg-[var(--white)] transition-colors hover:border-[var(--carbon)]"
                  >
                    <Image
                      src={staywise.screenshot.src}
                      alt={staywise.screenshot.alt}
                      width={staywise.screenshot.width}
                      height={staywise.screenshot.height}
                      priority
                      className="h-auto w-full object-cover"
                    />
                  </Link>
                ) : null}
              </div>

              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
                  {staywise.index} / {staywise.category}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-[var(--graphite)]">
                  {staywise.dateRangeLabel} · {staywise.commitSummaryLabel}
                </p>
                <h3 className="font-display mt-3 text-3xl font-semibold text-[var(--carbon)] sm:text-4xl">
                  <Link
                    href={`/work/${staywise.slug}`}
                    className="hover:text-[var(--vermilion-ink)]"
                  >
                    {staywise.title}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--graphite)]">
                  {staywise.oneLiner}
                </p>
                <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--carbon)]">
                  {staywise.stack.join(" · ")}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-[0.08em]">
                  <Link
                    href={`/work/${staywise.slug}`}
                    className="inline-flex min-h-[44px] items-center underline decoration-[var(--carbon)] underline-offset-4 hover:text-[var(--vermilion-ink)] hover:decoration-[var(--vermilion)]"
                  >
                    View case study ↗
                  </Link>
                  <a
                    href={staywise.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[var(--graphite)] underline decoration-[var(--grid)] underline-offset-4 hover:text-[var(--carbon)]"
                  >
                    Source ↗
                  </a>
                  {staywise.liveUrl ? (
                    <a
                      href={staywise.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-[var(--vermilion-ink)] underline decoration-[var(--vermilion)]/50 underline-offset-4 hover:decoration-[var(--vermilion)]"
                    >
                      Live demo ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-4 border-t border-[var(--grid)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {staywise.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--graphite)]">
                    {m.label}
                  </p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[var(--carbon)]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--graphite)]">{m.context}</p>
                </div>
              ))}
            </div>
          </article>

          {/* 02 KOYOKI KOMBAT */}
          <article className="border-b border-[var(--grid)] py-16 md:py-24">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4 lg:order-1">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
                  {koyoki.index} / {koyoki.category}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-[var(--graphite)]">
                  {koyoki.dateRangeLabel} · {koyoki.commitSummaryLabel}
                </p>
                <h3 className="font-display mt-3 text-3xl font-semibold text-[var(--carbon)] sm:text-4xl">
                  <Link
                    href={`/work/${koyoki.slug}`}
                    className="hover:text-[var(--vermilion-ink)]"
                  >
                    {koyoki.title}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--graphite)]">
                  {koyoki.oneLiner}
                </p>
                <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--carbon)]">
                  {koyoki.stack.join(" · ")}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-[0.08em]">
                  <Link
                    href={`/work/${koyoki.slug}`}
                    className="inline-flex min-h-[44px] items-center underline decoration-[var(--carbon)] underline-offset-4 hover:text-[var(--vermilion-ink)] hover:decoration-[var(--vermilion)]"
                  >
                    View case study ↗
                  </Link>
                  <a
                    href={koyoki.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[var(--graphite)] underline decoration-[var(--grid)] underline-offset-4 hover:text-[var(--carbon)]"
                  >
                    Source ↗
                  </a>
                  {koyoki.liveUrl ? (
                    <a
                      href={koyoki.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-[var(--vermilion-ink)] underline decoration-[var(--vermilion)]/50 underline-offset-4 hover:decoration-[var(--vermilion)]"
                    >
                      Live demo ↗
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="lg:col-span-8 lg:order-2">
                {koyoki.screenshot ? (
                  <Link
                    href={`/work/${koyoki.slug}`}
                    className="block overflow-hidden border border-[var(--grid)] bg-[var(--white)] transition-colors hover:border-[var(--carbon)]"
                  >
                    <Image
                      src={koyoki.screenshot.src}
                      alt={koyoki.screenshot.alt}
                      width={koyoki.screenshot.width}
                      height={koyoki.screenshot.height}
                      className="h-auto w-full object-cover"
                    />
                  </Link>
                ) : null}
              </div>
            </div>

            <div className="mt-10 grid gap-4 border-t border-[var(--grid)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {koyoki.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--graphite)]">
                    {m.label}
                  </p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[var(--carbon)]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--graphite)]">{m.context}</p>
                </div>
              ))}
            </div>
          </article>

          {/* 03 MENTAL HEALTH PULSE */}
          <article className="py-16 md:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
                  {pulse.index} / {pulse.category}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-[var(--graphite)]">
                  {pulse.dateRangeLabel} · {pulse.commitSummaryLabel}
                </p>
                <h3 className="font-display mt-3 text-3xl font-semibold text-[var(--carbon)] sm:text-4xl">
                  <Link
                    href={`/work/${pulse.slug}`}
                    className="hover:text-[var(--vermilion-ink)]"
                  >
                    {pulse.title}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--graphite)]">
                  {pulse.oneLiner}
                </p>
                <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--carbon)]">
                  {pulse.stack.join(" · ")}
                </p>

                <div className="mt-6 border border-[var(--grid)] bg-[var(--white)] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--graphite)]">
                    Service Anatomy (Single FastAPI Origin)
                  </p>
                  <p className="mt-2 font-mono text-xs text-[var(--carbon)]">
                    Request → Pydantic Validation → Thread-Safe Model → Score
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-[0.08em]">
                  <Link
                    href={`/work/${pulse.slug}`}
                    className="inline-flex min-h-[44px] items-center underline decoration-[var(--carbon)] underline-offset-4 hover:text-[var(--vermilion-ink)] hover:decoration-[var(--vermilion)]"
                  >
                    View case study ↗
                  </Link>
                  <a
                    href={pulse.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[var(--graphite)] underline decoration-[var(--grid)] underline-offset-4 hover:text-[var(--carbon)]"
                  >
                    Source ↗
                  </a>
                  {pulse.liveUrl ? (
                    <a
                      href={pulse.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-[var(--vermilion-ink)] underline decoration-[var(--vermilion)]/50 underline-offset-4 hover:decoration-[var(--vermilion)]"
                    >
                      Live demo ↗
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="lg:col-span-7">
                {pulse.screenshot ? (
                  <Link
                    href={`/work/${pulse.slug}`}
                    className="block overflow-hidden border border-[var(--grid)] bg-[var(--white)] transition-colors hover:border-[var(--carbon)]"
                  >
                    <Image
                      src={pulse.screenshot.src}
                      alt={pulse.screenshot.alt}
                      width={pulse.screenshot.width}
                      height={pulse.screenshot.height}
                      className="h-auto w-full object-cover"
                    />
                  </Link>
                ) : null}
              </div>
            </div>

            <div className="mt-10 grid gap-4 border-t border-[var(--grid)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {pulse.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--graphite)]">
                    {m.label}
                  </p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[var(--carbon)]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--graphite)]">{m.context}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* 3. ENGINEERING PHILOSOPHY */}
      <section className="border-b border-[var(--grid)] py-20 md:py-28">
        <div className="container-editorial">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
            02 — Engineering Philosophy
          </p>
          <h2 className="section-h2 font-display mt-3 max-w-[18ch] text-[var(--carbon)]">
            {PROFILE.philosophyHeading}
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {PROFILE.principles.map((p) => (
              <div key={p.index} className="border-t border-[var(--carbon)] pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--vermilion-ink)]">
                  {p.index}
                </p>
                <h3 className="font-display mt-2 text-xl font-semibold text-[var(--carbon)]">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--graphite)]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE LAB (DARK SECTION) */}
      <section id="lab" className="bg-[var(--carbon)] py-20 text-[var(--paper)] md:py-28">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 border-b border-[#2E312D] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#A9AEA7]">
                03 — The Lab
              </p>
              <h2 className="section-h2 font-display mt-3 text-[var(--paper)]">
                Ideas in motion.
              </h2>
            </div>
            <Link
              href="/lab"
              className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-[0.08em] text-[var(--paper)] underline decoration-[#525651] underline-offset-4 hover:decoration-[var(--vermilion)]"
            >
              Open standalone Lab ↗
            </Link>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <LabSignalPropagation dark />
            <LabGradientDescent dark />
          </div>
        </div>
      </section>

      {/* 5. TECHNICAL EXPERTISE (CSS-3D LAYER EXPLORER) */}
      <TechLayerExplorer layers={PROFILE.techLayers} />

      {/* 6. EXPERIENCE & ABOUT */}
      <section id="about" className="py-20 md:py-28">
        <div className="container-editorial">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
            05 — Experience &amp; About
          </p>
          <h2 className="section-h2 font-display mt-3 max-w-[18ch] text-[var(--carbon)]">
            {PROFILE.aboutHeading}
          </h2>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="max-w-[58ch] text-base leading-relaxed text-[var(--graphite)] sm:text-lg">
                {PROFILE.aboutParagraph}
              </p>

              <div className="mt-8 border-t border-[var(--grid)] pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
                  Education
                </h3>
                <p className="font-display mt-2 text-xl font-semibold text-[var(--carbon)]">
                  {PROFILE.education.institution}
                </p>
                <p className="mt-1 text-sm text-[var(--graphite)]">
                  {PROFILE.education.degree} · CGPA {PROFILE.education.cgpa}
                </p>
              </div>

              <div className="mt-8 border-t border-[var(--grid)] pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
                  Certifications
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {PROFILE.certifications.map((cert) => (
                    <li key={cert.title} className="text-sm text-[var(--carbon)]">
                      <span className="font-medium">{cert.title}</span>
                      <span className="text-[var(--graphite)]">
                        {" "}— {cert.issuer} ({cert.date})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6">
              {PROFILE.experience.map((exp) => (
                <div
                  key={exp.company}
                  className="border border-[var(--grid)] bg-[var(--white)] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--grid)] pb-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[var(--carbon)]">
                        {exp.company}
                      </h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-[var(--vermilion-ink)]">
                        {exp.role}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--graphite)]">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--carbon)]/90">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3">
                        <span
                          className="font-mono text-xs text-[var(--vermilion-ink)]"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 font-mono text-xs leading-relaxed text-[var(--graphite)]">
                    {exp.stack}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-[var(--graphite)]">
                    {exp.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
