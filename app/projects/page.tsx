import type { Metadata } from "next";
import Link from "next/link";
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
      <header className="space-y-2 px-4 pt-10 pb-8 md:px-6 md:pt-14">
        <h1 className="font-heading text-5xl md:text-7xl">All Projects</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Every project in one place. Filter by the kind of work, or browse the same projects as folders on the{" "}
          <Link href="/" className="text-foreground underline decoration-flag decoration-2 underline-offset-4 hover:text-flag">
            home page
          </Link>
          .
        </p>
      </header>
      <FullWidthDivider />
      <ProjectBrowser projects={projects} filters={filters} />
    </div>
  );
}
