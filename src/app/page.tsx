import {
  PortfolioMonolith,
  type PortfolioBlogItem,
  type PortfolioProjectItem,
} from "@/components/portfolio-monolith";
import {
  formatBlogDate,
  getAllPosts,
  getGroupedBlogEntries,
} from "@/lib/blog";
import { projects } from "@/lib/projects";

export default function HomePage() {
  const portfolioProjects: PortfolioProjectItem[] = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    category: project.category,
    origin: project.origin,
    summary: project.summary,
    role: project.role,
    year: project.year,
    status: project.status,
    metrics: project.metrics,
    tech: project.tech,
    repoUrl: project.repoUrl,
    blogLink: project.blogLink,
  }));

  const allPosts = getAllPosts();
  const groupedEntries = getGroupedBlogEntries();
  const latestPosts: PortfolioBlogItem[] = groupedEntries
    .slice(0, 4)
    .map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      excerpt: entry.excerpt,
      formattedDate: entry.date ? formatBlogDate(entry.date) : "",
      series: entry.series,
      part: entry.parts[0]?.part,
      partCount: entry.partCount,
    }));

  return (
    <PortfolioMonolith
      projects={portfolioProjects}
      posts={latestPosts}
      totalPosts={allPosts.length}
    />
  );
}
