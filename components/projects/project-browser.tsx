"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectTile } from "@/components/projects/project-tile";
import { cn } from "@/lib/utils";

type Filter = { id: string; label: string; count: number };

/**
 * The project grid with filter buttons above it. "All" shows everything;
 * each discipline button narrows the grid without leaving the page.
 */
export function ProjectBrowser({ projects, filters }: { projects: Project[]; filters: Filter[] }) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? projects : projects.filter((p) => p.discipline === active);
  const options: Filter[] = [{ id: "all", label: "All", count: projects.length }, ...filters];

  return (
    <>
      <div role="group" aria-label="Filter by discipline" className="flex flex-wrap gap-2 px-4 py-5 md:px-6">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={active === option.id}
            onClick={() => setActive(option.id)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors motion-reduce:transition-none",
              active === option.id
                ? "border-space bg-space text-papaya"
                : "border-border hover:border-space",
            )}
          >
            {option.label}
            <span className={active === option.id ? "text-papaya/70" : "text-muted-foreground"}>{option.count}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {`Showing ${shown.length} ${shown.length === 1 ? "project" : "projects"}`}
      </p>

      <ul className="grid gap-2 px-1 pb-8 md:grid-cols-2 md:px-3 lg:grid-cols-3">
        {shown.map((project) => (
          <li key={project.slug}>
            <ProjectTile project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
