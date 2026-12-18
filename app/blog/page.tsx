import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Engineering Notes",
  description: "Engineering notes on backend systems, database architecture, and applied AI by Rajendra Bist.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Engineering Notes | Rajendra Bist",
    description: "Engineering notes on backend systems, database architecture, and applied AI by Rajendra Bist.",
    url: "https://www.bistrajendra.com.np/blog",
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Rajendra Bist Engineering Notes" }],
  },
};

export default function BlogPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[var(--bg-page)] py-32 text-[var(--text-primary)]">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-tertiary)] transition-colors hover:text-[var(--accent)] mb-6"
        >
          <ArrowLeft size={14} />
          Back to Overview
        </Link>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Notes // Engineering
        </p>
        <h1 className="mt-4 text-4xl font-semibold md:text-6xl">
          Backend and AI systems, explained plainly.
        </h1>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="surface-panel rounded-xl p-6 hover:border-[var(--border-strong)]"
            >
              <p className="font-mono text-xs text-[var(--text-tertiary)]">
                {post.date} // {post.readingTime}
              </p>
              <h2 className="mt-4 text-xl font-semibold">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                {post.description}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
