import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { CASE_FILES } from "@/content/projects";

export const metadata = {
  title: "Projects | Rajendra Bist",
  description: "Production system case files, architecture specifications, and verified repository evidence.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Rajendra Bist",
    description: "Production system case files, architecture specifications, and verified repository evidence.",
    url: "/projects",
    locale: "en_IN",
    images: ["/opengraph-image"],
  },
};

export default function ProjectsIndexPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[var(--bg-page)] py-28 sm:py-36 text-[var(--text-primary)]">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-tertiary)] transition-colors hover:text-[var(--accent)] mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          <ArrowLeft size={14} />
          Back to Overview
        </Link>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] font-semibold">
          Case Files // Shipped Systems
        </p>
        <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
          Systems built around real constraints.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          Detailed technical specifications, interactive architecture diagrams, decisions, and verifiable repository evidence.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASE_FILES.map((study) => (
            <Link
              key={study.slug}
              href={`/projects/${study.slug}`}
              className="group flex flex-col justify-between rounded-[var(--radius-feature)] border border-[var(--border-hairline)] bg-[var(--bg-surface-1)] p-6 transition-all hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono text-[11px] px-2 py-0.5 rounded-[var(--radius-control)] border ${
                      study.status === 'Live'
                        ? 'border-[var(--status-live)] text-[var(--status-live)] bg-[var(--status-live-dim)]'
                        : 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-dim)]'
                    }`}
                  >
                    {study.status === 'Live' ? '● Live' : '◐ In Dev'}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-tertiary)]">{study.timeframe}</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {study.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {study.headline}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-xs text-[var(--accent)]">
                <span>Read case file</span>
                <span className="sr-only">: {study.title}</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
