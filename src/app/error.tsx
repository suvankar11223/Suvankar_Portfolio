"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-editorial py-24 md:py-32">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-ink)]">
        Runtime Fallback
      </p>
      <h1 className="font-display mt-4 text-3xl font-semibold text-[var(--fg)] sm:text-5xl">
        Something interrupted this view.
      </h1>
      <p className="mt-4 max-w-[54ch] text-base text-[var(--muted)]">
        Essential navigation, case studies, and the downloadable résumé remain available.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex min-h-[44px] cursor-pointer items-center border border-[var(--fg)] bg-[var(--fg)] px-5 py-3 font-mono text-xs font-medium text-[var(--bg)]"
        >
          Retry view
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center border border-[var(--rule)] bg-[var(--surface)] px-5 py-3 font-mono text-xs font-medium text-[var(--fg)]"
        >
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
