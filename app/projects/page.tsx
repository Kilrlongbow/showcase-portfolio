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
        <p className="mt-6 text-lg font-semibold">A collection of ideas brought to life.</p>
        <p className="mt-2 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          My work reflects my curiosity, creative interests and development as a designer and developer. Each
          experience gives me an opportunity to explore something different, challenge myself and discover new ways of
          combining creativity and technology.
        </p>
      </header>
      <FullWidthDivider />
      <ProjectBrowser projects={projects} filters={filters} />
    </div>
  );
}
