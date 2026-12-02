import type { Metadata } from "next";
import { projects, projectsByDiscipline } from "@/data/projects";
import { FullWidthDivider } from "@/components/projects/full-width-divider";
import { ProjectBrowser } from "@/components/projects/project-browser";

export const metadata: Metadata = {
  title: "All Projects",
  description: "Every project in the portfolio, with a short explanation of each, filterable by discipline.",
};

/**
 * The calm way through the portfolio: every project in one grid, filterable
 * by discipline, with no animation needed to find or open anything.
 */
export default function ProjectsPage() {
  const filters = projectsByDiscipline().map((group) => ({
    id: group.id,
    label: group.label,
    count: group.projects.length,
  }));

  return (
    <div className="mx-auto w-full max-w-6xl grow pb-12">
      <header className="px-4 pt-10 pb-8 md:px-6 md:pt-14">
        <h1 className="font-heading text-5xl md:text-7xl">All Projects</h1>
      </header>
      <FullWidthDivider />
      <ProjectBrowser projects={projects} filters={filters} />
    </div>
  );
}
