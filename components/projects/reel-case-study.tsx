"use client";

import { HaloReel } from "@/components/ui/halo-reel";
import { useMediaQuery } from "@/lib/use-media-query";
import type { CaseStudy } from "@/data/projects";
import { CaseStudyChapterSection, pad, useActiveChapter } from "@/components/projects/case-study-chapter";

/**
 * The photo reel keeps looping in a sticky column while the chapters scroll
 * past it. The label beside the ring follows the chapter in view.
 */
export function ReelCaseStudy({ caseStudy, color, ink }: { caseStudy: CaseStudy; color: string; ink: string }) {
  const { chapters, reel = [] } = caseStudy;
  const { active, refFor } = useActiveChapter();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const current = chapters[active]!;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
      {/* On desktop the ring runs out to the screen edge instead of being cut at the content column */}
      <div className="relative -mx-4 sm:-mx-8 lg:sticky lg:top-0 lg:mr-0 lg:-ml-[calc(max(0px,(100vw-72rem)/2)+2rem)] lg:h-svh lg:self-start">
        <HaloReel
          items={reel}
          aria-label="Hiccupviews photography, drag or use the arrow keys to turn"
          cardWidth={isDesktop ? 170 : 120}
          cardHeight={isDesktop ? 230 : 160}
          minScale={0.4}
          radiusXRatio={isDesktop ? 0.5 : 0.36}
          radiusYRatio={0.38}
          centerXRatio={isDesktop ? 0 : 0.5}
          holdDuration={1400}
          stepDuration={800}
          className="h-[380px] lg:h-full"
          centerLabel={
            isDesktop ? (
              <p aria-hidden="true" className="text-left">
                <span className="font-heading block text-6xl leading-none" style={{ color: ink }}>
                  {pad(active + 1)}
                </span>
                <span className="mt-2 block text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  / {pad(chapters.length)} · {current.title}
                </span>
              </p>
            ) : undefined
          }
        />
      </div>

      <div className="flex flex-col">
        {chapters.map((chapter, i) => (
          <CaseStudyChapterSection
            key={chapter.id}
            ref={refFor(i)}
            chapter={chapter}
            index={i}
            color={color}
            ink={ink}
            className="lg:first:pt-[18svh]"
          />
        ))}
      </div>
    </div>
  );
}
