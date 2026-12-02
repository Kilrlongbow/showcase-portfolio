"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HaloReel } from "@/components/ui/halo-reel";
import { useMediaQuery } from "@/lib/use-media-query";
import type { CaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The photo reel keeps looping in a sticky column while the chapters scroll
 * past it. The label beside the ring follows the chapter in view.
 */
export function ReelCaseStudy({ caseStudy, color, ink }: { caseStudy: CaseStudy; color: string; ink: string }) {
  const { chapters, reel } = caseStudy;
  const [active, setActive] = useState(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    // A chapter counts as active once it crosses the middle of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const el of chapterRefs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
          <section
            key={chapter.id}
            id={chapter.id}
            data-index={i}
            ref={(el) => {
              chapterRefs.current[i] = el;
            }}
            aria-labelledby={`${chapter.id}-title`}
            className="scroll-mt-8 border-t border-border py-12 first:border-t-0 lg:py-20 lg:first:pt-[18svh]"
          >
            <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              <span style={{ color: ink }}>{pad(i + 1)}</span>
              <span aria-hidden="true" className="mx-2 text-flag">
                /
              </span>
              {chapter.title}
            </p>
            <h2 id={`${chapter.id}-title`} className="font-heading mt-3 text-4xl sm:text-5xl">
              {chapter.heading}
            </h2>
            <div className="mt-5 flex max-w-prose flex-col gap-4 text-lg leading-relaxed">
              {chapter.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {chapter.quote && (
              <blockquote
                className="mt-8 border-l-4 pl-5 text-2xl leading-snug font-semibold sm:text-3xl"
                style={{ borderColor: color }}
              >
                {chapter.quote}
              </blockquote>
            )}

            {chapter.flow && (
              <ol className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center" aria-label="Concept flow">
                {chapter.flow.map((stepLabel, s) => (
                  <li key={stepLabel} className="flex items-center gap-2">
                    <span className="rounded-full border border-border px-4 py-2 text-sm font-semibold whitespace-nowrap">{stepLabel}</span>
                    {s < chapter.flow!.length - 1 && (
                      <ArrowRight aria-hidden="true" className="size-4 rotate-90 text-flag sm:rotate-0" />
                    )}
                  </li>
                ))}
              </ol>
            )}
            {chapter.flow && (
              <p className="mt-3 text-xs tracking-wide text-muted-foreground uppercase">Concept, not built yet</p>
            )}

            {chapter.images && chapter.images.length > 0 && (
              <div className={cn("mt-8 grid gap-4", chapter.images.length > 1 && "sm:grid-cols-2")}>
                {chapter.images.map((image) => (
                  <figure key={image.src}>
                    <div
                      className={cn(
                        "relative overflow-hidden rounded-lg bg-muted",
                        chapter.images!.length > 1 ? "aspect-[4/3]" : "aspect-[16/10]",
                      )}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                        className={image.fit === "contain" ? "object-contain p-3" : "object-cover"}
                      />
                    </div>
                    {image.caption && (
                      <figcaption className="mt-2 text-sm text-muted-foreground">{image.caption}</figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}

            {chapter.link && (
              <a
                href={chapter.link.href}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-space px-6 text-sm font-semibold text-papaya transition-colors hover:bg-flag motion-reduce:transition-none"
              >
                {chapter.link.label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
