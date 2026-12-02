import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { disciplines, isPlaceholder, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const disciplineLabel = (id: Project["discipline"]) => disciplines.find((d) => d.id === id)?.label ?? id;

/**
 * One project in a grid: the cover image, a meta line (discipline and when),
 * the title in the project's own colour and a short summary. The whole card is
 * one link; on hover the image zooms in slightly and the card gets a soft tint.
 */
export function ProjectTile({ project, className }: { project: Project; className?: string }) {
  const cover = project.cover ?? project.images[0];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex flex-col gap-3 rounded-xl p-3 transition-colors hover:bg-steel/10 active:bg-steel/15 motion-reduce:transition-none",
        className,
      )}
      style={{ "--ink": project.ink } as CSSProperties}
    >
      <div className="relative aspect-video overflow-hidden rounded-lg bg-muted shadow-md outline outline-offset-[3px] outline-border">
        {cover && (
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            unoptimized={cover.src.endsWith(".svg")}
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
          />
        )}
        <span className="absolute inset-x-0 bottom-0 h-1.5" style={{ backgroundColor: project.color }} />
      </div>

      <div className="space-y-2 px-1 pb-1">
        <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground group-hover:text-foreground">
          <span>{disciplineLabel(project.discipline)}</span>
          {project.meta.duration !== "—" && (
            <>
              <span aria-hidden="true" className="size-1 rounded-full bg-current" />
              <span>{project.meta.duration}</span>
            </>
          )}
        </p>
        <h3 className="font-heading flex items-start justify-between gap-2 text-2xl" style={{ color: "var(--ink)" }}>
          {project.title}
          <ArrowUpRight
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground group-hover:text-foreground">
          {isPlaceholder(project.summary) ? <span className="italic">Description coming soon.</span> : project.summary}
        </p>
      </div>
    </Link>
  );
}
