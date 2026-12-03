"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronDown, Search, X } from "lucide-react";

export interface BlogIndexPartItem {
  slug: string;
  title: string;
  excerpt: string;
  formattedDate: string;
  part?: number;
}

export interface BlogIndexEntryItem {
  kind: "series" | "standalone";
  slug: string;
  title: string;
  excerpt: string;
  formattedDate: string;
  series?: string;
  partCount: number;
  parts: BlogIndexPartItem[];
}

interface BlogIndexClientProps {
  entries: BlogIndexEntryItem[];
  totalArticles: number;
}

function matchesQuery(text: string | undefined, normalizedQuery: string): boolean {
  if (!text) return false;
  return text.toLowerCase().includes(normalizedQuery);
}

export function BlogIndexClient({
  entries,
  totalArticles,
}: BlogIndexClientProps) {
  const [query, setQuery] = useState("");
  const [expandedSeries, setExpandedSeries] = useState<Record<string, boolean>>({});

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEntries = normalizedQuery
    ? entries.filter((entry) => {
        if (
          matchesQuery(entry.title, normalizedQuery) ||
          matchesQuery(entry.excerpt, normalizedQuery) ||
          matchesQuery(entry.series, normalizedQuery)
        ) {
          return true;
        }
        return entry.parts.some(
          (part) =>
            matchesQuery(part.title, normalizedQuery) ||
            matchesQuery(part.excerpt, normalizedQuery)
        );
      })
    : entries;

  const toggleSeries = (seriesKey: string) => {
    setExpandedSeries((prev) => ({
      ...prev,
      [seriesKey]: !prev[seriesKey],
    }));
  };

  if (entries.length === 0) {
    return (
      <p className="font-mono text-sm text-[#7A7468] dark:text-zinc-500">
        No articles published yet.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="relative">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A7468] dark:text-zinc-500"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles, series, or chapters..."
            aria-label="Search blog articles"
            className="w-full rounded-xl border border-[#DFD9CE] bg-[#FAF8F3]/95 py-2.5 pr-10 pl-10 text-sm text-[#1C1A17] placeholder-[#7A7468] shadow-[0_1px_2px_rgba(28,25,23,0.03)] transition-colors focus:border-indigo-600/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:text-zinc-100 dark:placeholder-zinc-500 dark:shadow-none dark:focus:border-indigo-500/50"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#7A7468] transition-colors hover:bg-[#EFECE4] hover:text-[#1C1A17] dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#7A7468] dark:text-zinc-500">
          {normalizedQuery ? (
            <span>
              Showing {filteredEntries.length} of {entries.length} topics
            </span>
          ) : (
            <span>
              {entries.length} topics · {totalArticles} articles total
            </span>
          )}
        </div>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="rounded-xl border border-[#DFD9CE] bg-[#FAF8F3]/95 p-6 text-center dark:border-zinc-800/80 dark:bg-zinc-900/30">
          <p className="text-sm text-[#57534A] dark:text-zinc-400">
            No articles or chapters matched{" "}
            <span className="font-mono text-[#1C1A17] dark:text-zinc-200">
              &ldquo;{query.trim()}&rdquo;
            </span>
            .
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[#DFD9CE] px-3 py-1.5 font-mono text-xs text-[#4338CA] transition-colors hover:border-indigo-600/40 hover:bg-[#EFECE4]/60 dark:border-zinc-700 dark:text-indigo-300 dark:hover:border-indigo-500/50 dark:hover:bg-zinc-800/60"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredEntries.map((entry) => {
            if (entry.kind === "standalone") {
              return (
                <Link
                  key={entry.slug}
                  href={`/blog/${entry.slug}`}
                  className="group block rounded-xl border border-[#DFD9CE] bg-[#FAF8F3]/95 p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04),0_1px_0_rgba(255,255,255,0.8)_inset] transition-colors duration-150 hover:border-indigo-600/45 hover:bg-[#FDFCF9] dark:border-zinc-800/80 dark:bg-zinc-900/30 dark:shadow-none dark:hover:border-indigo-500/50 dark:hover:bg-zinc-900/60"
                >
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    {entry.series ? (
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-600/20 bg-indigo-500/[0.07] px-2 py-0.5 font-mono text-[11px] text-[#4338CA] dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                        {entry.series}
                      </span>
                    ) : (
                      <span />
                    )}

                    {entry.formattedDate && (
                      <time
                        dateTime={entry.formattedDate}
                        className="font-mono text-xs tabular-nums text-[#7A7468] dark:text-zinc-500"
                      >
                        {entry.formattedDate}
                      </time>
                    )}
                  </div>

                  <h2 className="font-heading text-lg font-semibold tracking-tight text-[#1C1A17] transition-colors group-hover:text-[#4338CA] dark:text-zinc-100 dark:group-hover:text-indigo-300">
                    {entry.title}
                  </h2>

                  {entry.excerpt && (
                    <p className="mt-2 text-sm leading-relaxed text-[#57534A] dark:text-zinc-400">
                      {entry.excerpt}
                    </p>
                  )}

                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#4338CA] transition-colors group-hover:text-indigo-600 dark:text-indigo-400 dark:group-hover:text-indigo-300">
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            }

            const seriesKey = entry.series ?? entry.slug;
            const hasMatchingPart =
              normalizedQuery.length > 0 &&
              entry.parts.some(
                (part) =>
                  matchesQuery(part.title, normalizedQuery) ||
                  matchesQuery(part.excerpt, normalizedQuery)
              );
            const isExpanded = Boolean(expandedSeries[seriesKey]) || hasMatchingPart;

            return (
              <div
                key={seriesKey}
                className="rounded-xl border border-[#DFD9CE] bg-[#FAF8F3]/95 p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04),0_1px_0_rgba(255,255,255,0.8)_inset] transition-colors duration-150 hover:border-indigo-600/45 dark:border-zinc-800/80 dark:bg-zinc-900/30 dark:shadow-none dark:hover:border-indigo-500/40"
              >
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-600/20 bg-indigo-500/[0.07] px-2 py-0.5 font-mono text-[11px] text-[#4338CA] dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                    <BookOpen className="h-3 w-3" />
                    <span>{entry.series}</span>
                    <span aria-hidden className="opacity-50">
                      ·
                    </span>
                    <span>{entry.partCount}-part series</span>
                  </span>

                  {entry.formattedDate && (
                    <span className="font-mono text-xs tabular-nums text-[#7A7468] dark:text-zinc-500">
                      {entry.formattedDate}
                    </span>
                  )}
                </div>

                <Link href={`/blog/${entry.slug}`} className="group block">
                  <h2 className="font-heading text-lg font-semibold tracking-tight text-[#1C1A17] transition-colors group-hover:text-[#4338CA] dark:text-zinc-100 dark:group-hover:text-indigo-300">
                    {entry.title}
                  </h2>

                  {entry.excerpt && (
                    <p className="mt-2 text-sm leading-relaxed text-[#57534A] dark:text-zinc-400">
                      {entry.excerpt}
                    </p>
                  )}
                </Link>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/blog/${entry.slug}`}
                    className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#4338CA] transition-colors hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300"
                  >
                    <span>Start Part 1</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleSeries(seriesKey)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#DFD9CE] bg-[#EFECE4]/60 px-2.5 py-1 font-mono text-[11px] text-[#3F3B34] transition-colors hover:border-indigo-600/35 hover:text-[#4338CA] dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-300"
                  >
                    <span>
                      {isExpanded
                        ? "Hide parts"
                        : `View all ${entry.partCount} parts`}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-4 border-t border-[#DFD9CE] pt-4 dark:border-zinc-800/80">
                    <ol className="space-y-1.5">
                      {entry.parts.map((part, idx) => {
                        const partMatches =
                          normalizedQuery.length > 0 &&
                          (matchesQuery(part.title, normalizedQuery) ||
                            matchesQuery(part.excerpt, normalizedQuery));

                        return (
                          <li key={part.slug}>
                            <Link
                              href={`/blog/${part.slug}`}
                              className={`flex items-baseline justify-between gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${
                                partMatches
                                  ? "border-indigo-600/40 bg-indigo-500/[0.08] text-[#1C1A17] dark:border-indigo-500/45 dark:bg-indigo-500/10 dark:text-zinc-100"
                                  : "border-transparent hover:border-[#DFD9CE] hover:bg-[#EFECE4]/70 text-[#3F3B34] dark:text-zinc-300 dark:hover:border-zinc-800 dark:hover:bg-zinc-900/70"
                              }`}
                            >
                              <div className="flex min-w-0 items-baseline gap-2.5">
                                <span className="shrink-0 font-mono text-[11px] text-[#4338CA] dark:text-indigo-400">
                                  Part {part.part ?? idx + 1}
                                </span>
                                <span className="truncate font-medium">
                                  {part.title}
                                </span>
                              </div>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#7A7468] dark:text-zinc-500" />
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
