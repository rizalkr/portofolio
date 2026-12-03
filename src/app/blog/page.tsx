import type { Metadata } from "next";
import {
  BlogIndexClient,
  type BlogIndexEntryItem,
} from "@/components/blog-index-client";
import { PageAtmosphere, SiteFooter, SubpageHeader } from "@/components/theme-toggle";
import {
  formatBlogDate,
  getAllPosts,
  getGroupedBlogEntries,
} from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Rizal Kurnia",
  description:
    "Engineering notes on full-stack security, Multi-LoRA fine-tuning, context engineering, semantic search, and production hardening.",
};

export default function BlogIndexPage() {
  const allPosts = getAllPosts();
  const groupedEntries = getGroupedBlogEntries();

  const serializedEntries: BlogIndexEntryItem[] = groupedEntries.map((entry) => ({
    kind: entry.kind,
    slug: entry.slug,
    title: entry.title,
    excerpt: entry.excerpt,
    formattedDate: entry.date ? formatBlogDate(entry.date) : "",
    series: entry.series,
    partCount: entry.partCount,
    parts: entry.parts.map((part) => ({
      slug: part.slug,
      title: part.title,
      excerpt: part.excerpt,
      formattedDate: part.date ? formatBlogDate(part.date) : "",
      part: part.part,
    })),
  }));

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F4F1EA] text-[#1C1A17] transition-colors duration-300 selection:bg-indigo-600/15 selection:text-indigo-900 dark:bg-zinc-950 dark:text-zinc-100">
      <PageAtmosphere />

      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-0 pb-24 sm:px-8">
        <SubpageHeader backHref="/" backLabel="Back to home" />

        <header className="mb-8 space-y-3 border-b border-[#DFD9CE] pb-8 dark:border-zinc-800/80">
          <p className="font-mono text-xs uppercase tracking-widest text-[#7A7468] dark:text-zinc-500">
            Engineering Writing
          </p>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1C1A17] dark:text-zinc-100">
            Blog
          </h1>
          <p className="text-sm leading-relaxed text-[#57534A] dark:text-zinc-400">
            Post-mortems and architecture notes on full-stack security, Multi-LoRA
            fine-tuning, context engineering, and production hardening.
          </p>
        </header>

        <BlogIndexClient
          entries={serializedEntries}
          totalArticles={allPosts.length}
        />

        <SiteFooter />
      </div>
    </div>
  );
}
