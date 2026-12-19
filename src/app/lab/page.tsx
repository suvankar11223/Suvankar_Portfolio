import type { Metadata } from "next";
import Link from "next/link";
import { LabGradientDescent } from "@/components/LabGradientDescent";
import { LabSignalPropagation } from "@/components/LabSignalPropagation";

export const metadata: Metadata = {
  title: "The Lab",
  description:
    "Two browser-only interactive engineering experiments: layered signal propagation and 2D gradient descent.",
};

export default function LabPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-editorial">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--graphite)]">
          The Lab / Interactive Experiments
        </p>
        <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[var(--carbon)] sm:text-6xl">
          Ideas in motion.
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[var(--graphite)]">
          Two lightweight, browser-only educational schematics built without WebGL,
          external APIs, or pretrained ML weights.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <LabSignalPropagation />
          <LabGradientDescent />
        </div>

        <div className="mt-12 border-t border-[var(--grid)] pt-8">
          <Link
            href="/#work"
            className="inline-flex min-h-[44px] items-center font-mono text-xs font-medium text-[var(--carbon)] underline underline-offset-4 hover:text-[var(--vermilion)]"
          >
            ← Back to Selected Work
          </Link>
        </div>
      </div>
    </section>
  );
}
