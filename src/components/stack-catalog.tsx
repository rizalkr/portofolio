"use client";

import { useState } from "react";
import Link from "next/link";
import type { StackCategoryId } from "@/lib/stack";
import { cn } from "@/lib/utils";

export interface ResolvedStackProject {
  slug: string;
  label: string;
}

export interface ResolvedStackItem {
  name: string;
  usage: string;
  projects: ResolvedStackProject[];
}

export interface ResolvedStackGroup {
  id: StackCategoryId;
  index: string;
  label: string;
  description: string;
  items: ResolvedStackItem[];
}

interface StackCatalogProps {
  groups: ResolvedStackGroup[];
  totalItems: number;
}

type CategoryFilter = "all" | StackCategoryId;

export function StackCatalog({ groups, totalItems }: StackCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");

  const visibleGroups =
    activeCategory === "all"
      ? groups
      : groups.filter((group) => group.id === activeCategory);

  const filterButtonClass = (active: boolean) =>
    cn(
      "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
      active
        ? "border-indigo-600/35 bg-indigo-600/10 text-[#4338CA] dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-300"
        : "border-[#DFD9CE] bg-[#FAF8F3]/90 text-[#57534A] hover:border-[#C8C0B0] hover:text-[#1C1A17] dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
    );

  return (
    <div className="space-y-10">
      <div
        role="tablist"
        aria-label="Filter tech stack by category"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
          className={filterButtonClass(activeCategory === "all")}
        >
          <span>All</span>
          <span className="text-[10px] tabular-nums opacity-75">{totalItems}</span>
        </button>

        {groups.map((group) => {
          const isActive = activeCategory === group.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(group.id)}
              className={filterButtonClass(isActive)}
            >
              <span>{group.label}</span>
              <span className="text-[10px] tabular-nums opacity-75">
                {group.items.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-12">
        {visibleGroups.map((group) => (
          <section key={group.id} aria-labelledby={`stack-${group.id}`} className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DFD9CE] pb-3 dark:border-zinc-800/80">
              <div className="space-y-1">
                <h2
                  id={`stack-${group.id}`}
                  className="font-mono text-xs font-medium uppercase tracking-widest text-[#4338CA] dark:text-indigo-400"
                >
                  {group.index} {"//"} {group.label}
                </h2>
                <p className="text-xs leading-relaxed text-[#57534A] dark:text-zinc-400">
                  {group.description}
                </p>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-[#7A7468] dark:text-zinc-500">
                {group.items.length} tools
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <article
                  key={item.name}
                  className="flex flex-col justify-between rounded-xl border border-[#DFD9CE] bg-[#FAF8F3]/95 p-4 shadow-[0_1px_2px_rgba(28,25,23,0.03)] dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:shadow-none"
                >
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-[#1C1A17] dark:text-zinc-100">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534A] dark:text-zinc-400">
                      {item.usage}
                    </p>
                  </div>

                  {item.projects.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.projects.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/projects/${project.slug}`}
                          className="rounded-md border border-[#DDD7CA] bg-[#EFECE4]/90 px-2 py-0.5 font-mono text-[10px] text-[#4A463E] transition-colors hover:border-indigo-600/40 hover:text-[#4338CA] dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400 dark:hover:border-indigo-500/40 dark:hover:text-indigo-300"
                        >
                          {project.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
