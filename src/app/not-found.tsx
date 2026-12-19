import Link from "next/link";
import { SITE_CONFIG } from "@/content/profile";

export default function NotFound() {
  return (
    <section className="container-editorial py-24 md:py-36">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
        HTTP 404 / Route Not Found
      </p>
      <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[var(--fg)] sm:text-6xl">
        This coordinate doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--muted)]">
        The requested page or case study could not be found. Return to the main portfolio,
        browse the verified case studies, or download the résumé directly.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center border border-[var(--fg)] bg-[var(--fg)] px-5 py-3 font-mono text-xs font-medium text-[var(--bg)] hover:border-[var(--accent)] hover:bg-[var(--accent)]"
        >
          Return Home →
        </Link>
        <a
          href={SITE_CONFIG.resumePath}
          download="Suvankar_Nayak_Resume.pdf"
          className="inline-flex min-h-[44px] items-center border border-[var(--rule)] bg-[var(--surface)] px-5 py-3 font-mono text-xs font-medium text-[var(--fg)] hover:border-[var(--fg)]"
        >
          Download Résumé (PDF) ↓
        </a>
      </div>
    </section>
  );
}
