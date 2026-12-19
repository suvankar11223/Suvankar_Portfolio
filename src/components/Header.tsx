import Link from "next/link";
import { PROFILE, SITE_CONFIG } from "@/content/profile";

const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/lab", label: "Lab" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[var(--grid)] bg-[var(--paper)]">
      <div className="container-editorial flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-[var(--carbon)] transition-colors hover:text-[var(--vermilion-ink)]"
          aria-label={`${PROFILE.monogram} — ${PROFILE.name} Home`}
        >
          {PROFILE.monogram}
        </Link>

        {/* Desktop navigation — 12px mono uppercase, zero blur, zero JS required */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)] underline-offset-4 transition-colors duration-200 hover:text-[var(--vermilion-ink)] hover:underline hover:decoration-[var(--vermilion)]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)] underline-offset-4 transition-colors duration-200 hover:text-[var(--vermilion-ink)] hover:underline hover:decoration-[var(--vermilion)]"
          >
            Contact ↗
          </Link>
          <a
            href={SITE_CONFIG.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center border border-[var(--carbon)] bg-[var(--carbon)] px-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--paper)] transition-colors duration-150 hover:border-[var(--vermilion)] hover:bg-[var(--vermilion)]"
          >
            Résumé ↗
          </a>
        </nav>

        {/* Mobile navigation using native <details> so it works with JS disabled */}
        <div className="flex items-center gap-3 md:hidden">
          <details className="mobile-nav relative">
            <summary
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center px-2 font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)]"
              aria-label="Toggle navigation menu"
            >
              Menu
            </summary>
            <nav
              aria-label="Mobile"
              className="fixed inset-x-0 top-14 z-50 border-b border-[var(--grid)] bg-[var(--paper)] p-6"
            >
              <ul className="flex flex-col divide-y divide-[var(--grid)]">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-[44px] items-center font-mono text-sm uppercase tracking-[0.08em] text-[var(--carbon)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/#contact"
                    className="flex min-h-[44px] items-center font-mono text-sm uppercase tracking-[0.08em] text-[var(--carbon)]"
                  >
                    Contact ↗
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center font-mono text-sm uppercase tracking-[0.08em] text-[var(--vermilion-ink)]"
                  >
                    Résumé (PDF) ↗
                  </a>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
