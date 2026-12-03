"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { BookOpen, Check, ChevronDown } from "lucide-react";

export interface SeriesChapterItem {
  slug: string;
  title: string;
  part?: number;
}

interface SeriesChapterSwitcherProps {
  seriesName: string;
  currentSlug: string;
  chapters: SeriesChapterItem[];
}

export function SeriesChapterSwitcher({
  seriesName,
  currentSlug,
  chapters,
}: SeriesChapterSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [open]);

  if (chapters.length <= 1) {
    return null;
  }

  const currentIndex = chapters.findIndex((chapter) => chapter.slug === currentSlug);
  const currentChapter = currentIndex >= 0 ? chapters[currentIndex] : chapters[0];
  const currentPartNumber = currentChapter.part ?? Math.max(1, currentIndex + 1);

  return (
    <div ref={containerRef} className="relative mt-8">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#DFD9CE] bg-[#FAF8F3]/95 px-4 py-3 text-left shadow-[0_1px_3px_rgba(28,25,23,0.04)] transition-colors hover:border-indigo-600/45 hover:bg-[#FDFCF9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800/80 dark:bg-zinc-900/35 dark:shadow-none dark:hover:border-indigo-500/50 dark:hover:bg-zinc-900/60"
      >
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#4338CA] dark:text-indigo-300">
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>
              Series Chapters · Part {currentPartNumber} of {chapters.length}
            </span>
          </div>
          <p className="truncate text-sm font-medium text-[#1C1A17] dark:text-zinc-200">
            {seriesName}
          </p>
        </div>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#7A7468] transition-transform duration-150 dark:text-zinc-400 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          className="mt-2 rounded-xl border border-[#DFD9CE] bg-[#FAF8F3] p-2 shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
        >
          <p className="px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#7A7468] dark:text-zinc-500">
            Jump to chapter
          </p>
          <ol className="space-y-1">
            {chapters.map((chapter, idx) => {
              const isCurrent = chapter.slug === currentSlug;
              const partNumber = chapter.part ?? idx + 1;

              return (
                <li key={chapter.slug}>
                  <Link
                    href={`/blog/${chapter.slug}`}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                      isCurrent
                        ? "bg-indigo-500/[0.1] font-medium text-[#4338CA] dark:bg-indigo-500/15 dark:text-indigo-300"
                        : "text-[#3F3B34] hover:bg-[#EFECE4] hover:text-[#1C1A17] dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100"
                    }`}
                  >
                    <div className="flex min-w-0 items-baseline gap-2.5">
                      <span className="shrink-0 font-mono text-[11px] text-[#4338CA] dark:text-indigo-400">
                        Part {partNumber}
                      </span>
                      <span className="truncate">{chapter.title}</span>
                    </div>

                    {isCurrent && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded border border-indigo-600/25 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[10px] text-[#4338CA] dark:border-indigo-500/35 dark:text-indigo-300">
                        <Check className="h-3 w-3" />
                        <span>Current</span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
