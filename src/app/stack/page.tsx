import type { Metadata } from "next";
import {
  StackCatalog,
  type ResolvedStackGroup,
} from "@/components/stack-catalog";
import {
  PageAtmosphere,
  SiteFooter,
  SubpageHeader,
} from "@/components/theme-toggle";
import { projects } from "@/lib/projects";
import {
  PROJECT_SHORT_NAMES,
  STACK_GROUPS,
  TOTAL_STACK_ITEMS,
} from "@/lib/stack";

export const metadata: Metadata = {
  title: "Tech Stack — Rizal Kurnia",
  description:
    "Languages, frameworks, databases, AI tooling, and analytics libraries used across my shipped projects.",
};

export default function StackPage() {
  const projectMap = new Map(projects.map((project) => [project.slug, project]));

  const resolvedGroups: ResolvedStackGroup[] = STACK_GROUPS.map((group) => ({
    id: group.id,
    index: group.index,
    label: group.label,
    description: group.description,
    items: group.items.map((item) => ({
      name: item.name,
      usage: item.usage,
      projects: item.projectSlugs
        .filter((slug) => projectMap.has(slug))
        .map((slug) => ({
          slug,
          label:
            PROJECT_SHORT_NAMES[slug] ??
            projectMap.get(slug)!.title.split(":")[0],
        })),
    })),
  }));

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F4F1EA] text-[#1C1A17] transition-colors duration-300 selection:bg-indigo-600/15 selection:text-indigo-900 dark:bg-zinc-950 dark:text-zinc-100">
      <PageAtmosphere />

      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-0 pb-24 sm:px-8">
        <SubpageHeader backHref="/" backLabel="Back to home" />

        <header className="mb-8 space-y-3 border-b border-[#DFD9CE] pb-8 dark:border-zinc-800/80">
          <p className="font-mono text-xs uppercase tracking-widest text-[#7A7468] dark:text-zinc-500">
            Full Tooling
          </p>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1C1A17] dark:text-zinc-100">
            Tech Stack
          </h1>
          <p className="text-sm leading-relaxed text-[#57534A] dark:text-zinc-400">
            Every language, framework, database, and analytics tool below is
            backed by at least one shipped project—click any project tag to inspect
            its case study.
          </p>
        </header>

        <StackCatalog groups={resolvedGroups} totalItems={TOTAL_STACK_ITEMS} />

        <SiteFooter />
      </div>
    </div>
  );
}
