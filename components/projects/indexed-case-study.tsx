"use client";

import type { CaseStudy } from "@/data/projects";
import { CaseStudyChapters, pad, useActiveChapter } from "@/components/projects/case-study-chapter";
import { cn } from "@/lib/utils";


/** The chapters of a case study with a sticky index beside them on desktop */
export function IndexedCaseStudy({ caseStudy, color, ink }: { caseStudy: CaseStudy; color: string; ink: string }) {
  const { chapters } = caseStudy;
  const { active, refFor } = useActiveChapter();

  return (
    <>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <nav aria-label="Chapters" className="hidden lg:block">
          <ol className="sticky top-8 flex flex-col gap-1 py-12 text-sm">
            {chapters.map((chapter, i) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  aria-current={active === i ? "location" : undefined}
                  className={cn(
                    "flex gap-3 rounded-md px-3 py-1.5 transition-colors hover:bg-steel/10 motion-reduce:transition-none",
                    active === i ? "bg-steel/10 font-semibold text-foreground" : "text-muted-foreground",
                  )}
                >
                  <span className="tabular-nums" style={active === i ? { color: ink } : undefined}>
                    {pad(i + 1)}
                  </span>
                  {chapter.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex max-w-3xl flex-col">
          <CaseStudyChapters chapters={chapters} color={color} ink={ink} refFor={refFor} />
        </div>
      </div>
    </>
  );
}
