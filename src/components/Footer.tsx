import { ContactSection } from "@/components/ContactSection";
import { PROFILE } from "@/content/profile";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[var(--grid)] bg-[var(--paper)] text-[var(--carbon)]"
    >
      <div className="container-editorial py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
          07 / Contact
        </p>
        <h2 className="section-h2 font-display mt-4 max-w-[16ch] text-[var(--carbon)]">
          Let&apos;s build something meaningful.
        </h2>

        <div className="mt-12">
          <ContactSection />
        </div>

        <p className="mt-14 border-t border-[var(--grid)] pt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--graphite)]">
          {PROFILE.name} · {PROFILE.roleLine}
        </p>
      </div>
    </footer>
  );
}
