"use client";

import Image from "next/image";
import { memo, useCallback, useEffect, useRef, useState, type Ref } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CaseStudyChapter } from "@/data/projects";
import { cn } from "@/lib/utils";

export const pad = (n: number) => String(n).padStart(2, "0");

/** Index of the chapter crossing the middle of the screen, plus the refs to attach to each chapter */
export function useActiveChapter() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const el of refs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Stable, so memoised chapter lists don't re-render when the active chapter changes
  const refFor = useCallback(
    (i: number) => (el: HTMLElement | null) => {
      refs.current[i] = el;
    },
    [],
  );
  return { active, refFor };
}

/** One chapter of a long-form case study: kicker, heading, text and its evidence */
export function CaseStudyChapterSection({
  chapter,
  index,
  color,
  ink,
  className,
  ref,
}: {
  chapter: CaseStudyChapter;
  index: number;
  color: string;
  ink: string;
  className?: string;
  ref?: Ref<HTMLElement>;
}) {
  const images = chapter.images ?? [];

  return (
    <section
      ref={ref}
      id={chapter.id}
      data-index={index}
      aria-labelledby={`${chapter.id}-title`}
      className={cn("scroll-mt-8 border-t border-border py-12 first:border-t-0 lg:py-20", className)}
    >
      <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
        <span style={{ color: ink }}>{pad(index + 1)}</span>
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

      {chapter.list && (
        <ul className="mt-6 grid max-w-prose gap-2 sm:grid-cols-2">
          {chapter.list.map((item) => (
            <li key={item} className="flex gap-3 rounded-lg border border-border px-4 py-3 text-base">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full" style={{ background: color }} />
              {item}
            </li>
          ))}
        </ul>
      )}

      {chapter.quote && (
        <blockquote
          className="mt-8 border-l-4 pl-5 text-2xl leading-snug font-semibold sm:text-3xl"
          style={{ borderColor: color }}
        >
          {chapter.quote}
        </blockquote>
      )}

      {chapter.flow && (
        <ol className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center" aria-label={chapter.flowLabel ?? "Flow"}>
          {chapter.flow.map((stepLabel, s) => (
            <li key={stepLabel} className="flex items-center gap-2">
              <span className="rounded-full border border-border px-4 py-2 text-sm font-semibold whitespace-nowrap">
                {stepLabel}
              </span>
              {s < chapter.flow!.length - 1 && (
                <ArrowRight aria-hidden="true" className="size-4 rotate-90 text-flag sm:rotate-0" />
              )}
            </li>
          ))}
        </ol>
      )}
      {chapter.flowNote && (
        <p className="mt-3 text-xs tracking-wide text-muted-foreground uppercase">{chapter.flowNote}</p>
      )}

      {images.length > 0 && (
        <div
          className={cn(
            "mt-8 grid gap-4",
            chapter.phones ? "grid-cols-3 gap-3 sm:gap-6" : images.length > 1 && "sm:grid-cols-2",
          )}
        >
          {images.map((image) => (
            <figure key={image.src}>
              <div
                className={cn(
                  "relative overflow-hidden",
                  chapter.phones
                    ? "aspect-[1/2] rounded-[1.25rem] border-4 border-space shadow-lg sm:rounded-[1.75rem] sm:border-[6px]"
                    : images.length > 1
                      ? "aspect-[4/3] rounded-lg"
                      : "aspect-[16/10] rounded-lg",
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={chapter.phones ? "(min-width: 1024px) 15vw, 33vw" : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"}
                  className={image.fit === "contain" ? "object-contain p-3 mix-blend-multiply" : "object-cover"}
                />
              </div>
              {image.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{image.caption}</figcaption>}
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
  );
}

/**
 * All chapters of a case study. Memoised: scrolling only changes which chapter
 * is active, and that must not re-render every chapter and image.
 */
export const CaseStudyChapters = memo(function CaseStudyChapters({
  chapters,
  color,
  ink,
  refFor,
  firstClassName,
}: {
  chapters: CaseStudyChapter[];
  color: string;
  ink: string;
  refFor: (i: number) => (el: HTMLElement | null) => void;
  firstClassName?: string;
}) {
  return chapters.map((chapter, i) => (
    <CaseStudyChapterSection
      key={chapter.id}
      ref={refFor(i)}
      chapter={chapter}
      index={i}
      color={color}
      ink={ink}
      className={firstClassName}
    />
  ));
});
