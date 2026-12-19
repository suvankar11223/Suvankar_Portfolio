import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { getProjectBySlug, PROJECTS } from "@/content/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.oneLiner,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="py-14 md:py-24">
      <div className="container-editorial">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
          <Link href="/" className="hover:text-[var(--carbon)]">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link href="/#work" className="hover:text-[var(--carbon)]">
            Work
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[var(--carbon)]">{project.title}</span>
        </nav>

        <header className="border-b border-[var(--grid)] pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
            {project.index} / {project.category}
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-[var(--graphite)]">
            {project.dateRangeLabel} · {project.commitSummaryLabel}
          </p>
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[var(--carbon)] sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-sm text-[var(--graphite)]">
            {project.subtitle}
          </p>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-[var(--carbon)]/90">
            {project.overview}
          </p>
          {project.tutorialCredit ? (
            <div className="mt-5 max-w-[62ch] border-l-2 border-[var(--grid)] pl-4 text-sm text-[var(--carbon)]">
              <a
                href={project.tutorialCredit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs underline decoration-[var(--carbon)] underline-offset-4 hover:text-[var(--vermilion-ink)]"
              >
                {project.tutorialCredit.label} ↗
              </a>
              <p className="mt-1.5 text-sm text-[var(--graphite)]">
                {project.tutorialCredit.additions}
              </p>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[var(--carbon)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--paper)] transition-colors hover:bg-[var(--vermilion)]"
            >
              <span>Source repository ↗</span>
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--carbon)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)] transition-colors hover:bg-[var(--carbon)] hover:text-[var(--paper)]"
              >
                <span>Open live demo ↗</span>
              </a>
            ) : null}
          </div>
          <p className="mt-3 font-mono text-[11px] text-[var(--graphite)]">
            {project.liveUrlNote}
          </p>
        </header>

        {/* Screenshot (only when authentic owner screenshot exists) */}
        {project.screenshot ? (
          <section className="py-12">
            <figure className="border border-[var(--grid)] bg-[var(--white)] p-2 sm:p-4">
              <Image
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                width={project.screenshot.width}
                height={project.screenshot.height}
                priority
                className="h-auto w-full object-cover"
              />
              <figcaption className="mt-3 px-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--graphite)]">
                {project.screenshot.alt}
              </figcaption>
            </figure>
          </section>
        ) : null}

        {/* Evaluation */}
        <section className="border-y border-[var(--grid)] py-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
            Evaluation &amp; Verified Metrics
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((m) => (
              <div key={m.label} className="border border-[var(--grid)] bg-[var(--white)] p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--graphite)]">
                  {m.label}
                </p>
                <p className="font-display mt-2 text-2xl font-semibold text-[var(--carbon)]">
                  {m.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--graphite)]">
                  {m.context}
                </p>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-2 text-sm text-[var(--graphite)]">
            {project.evaluationNotes.map((note, i) => (
              <li key={i}>• {note}</li>
            ))}
          </ul>
        </section>

        {/* Problem & Solution */}
        <section className="grid gap-12 border-b border-[var(--grid)] py-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
              Problem
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--carbon)]/90">
              {project.problem}
            </p>
          </div>
          <div className="md:col-span-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
              Solution
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--carbon)]/90">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Interactive Architecture */}
        <section className="border-b border-[var(--grid)] py-14">
          <ArchitectureDiagram nodes={project.architectureNodes} projectTitle={project.title} />
        </section>

        {/* Engineering Decisions & Challenges */}
        <section className="grid gap-12 border-b border-[var(--grid)] py-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
              Engineering Decisions
            </h2>
            <div className="mt-5 space-y-6">
              {project.decisions.map((d) => (
                <div key={d.title} className="border-l-2 border-[var(--carbon)] pl-4">
                  <h3 className="font-display text-base font-semibold text-[var(--carbon)]">
                    {d.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--graphite)]">
                    {d.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--vermilion-ink)]">
              Challenges &amp; Boundaries
            </h2>
            <ul className="mt-5 space-y-4">
              {project.challenges.map((c, i) => (
                <li
                  key={i}
                  className="border border-[var(--grid)] bg-[var(--white)] p-4 text-sm leading-relaxed text-[var(--carbon)]/90"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Stack & Next */}
        <section className="pt-12">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
            Stack: {project.stack.join(" · ")}
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--grid)] pt-8 font-mono text-xs uppercase tracking-[0.08em]">
            <Link href="/#work" className="inline-flex min-h-[44px] items-center text-[var(--graphite)] hover:text-[var(--carbon)]">
              ← Back to selected work
            </Link>
            <Link
              href={`/work/${nextProject.slug}`}
              className="inline-flex min-h-[44px] items-center border border-[var(--carbon)] px-5 py-2.5 text-[var(--carbon)] hover:bg-[var(--carbon)] hover:text-[var(--paper)]"
            >
              Next: {nextProject.title} ↗
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
