"use client";

import { memo } from "react";
import { CATEGORY_STYLE, FlashCardWall } from "@/components/ui/flashcard-wall";
import type { CaseStudy } from "@/data/projects";
import { CaseStudyChapters, pad, useActiveChapter } from "@/components/projects/case-study-chapter";
import { cn } from "@/lib/utils";

/** The flash-card band. Memoised so the chapter index updating on scroll never re-renders the wall */
const WallBand = memo(function WallBand({ wall }: { wall: NonNullable<CaseStudy["wall"]> }) {
  return (
    <figure className="relative">
      {/* Breaks out of the content column to the full screen width */}
      <div className="relative left-1/2 h-[420px] w-screen -translate-x-1/2 sm:h-[520px] lg:h-[600px]">
        <FlashCardWall decorative cards={wall.cards} />
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{wall.caption}</figcaption>
      {/* The wall itself is visual; this is the same content for screen readers */}
      <ul className="sr-only">
        {wall.cards.map((card) => (
          <li key={card.question}>
            {CATEGORY_STYLE[card.category].label}: {card.question}
          </li>
        ))}
      </ul>
    </figure>
  );
});

/**
 * A full-width wall of flash cards under the header, then the chapters with
 * a sticky index beside them on desktop.
 */
export function WallCaseStudy({ caseStudy, color, ink }: { caseStudy: CaseStudy; color: string; ink: string }) {
  const { chapters, wall } = caseStudy;
  const { active, refFor } = useActiveChapter();

  return (
    <>
      {wall && <WallBand wall={wall} />}

      <div className="mt-8 grid grid-cols-1 lg:mt-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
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
