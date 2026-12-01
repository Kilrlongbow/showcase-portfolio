"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { FolderRow } from "@/components/folder-row";
import { WheelCarousel, type WheelCarouselItem, wrapIndex } from "@/components/wheel-carousel";
import { useMediaQuery } from "@/lib/use-media-query";
import { NameSpotlight } from "@/components/name-spotlight";

/** The wheel looks empty with only a few names, so the list is repeated */
const MIN_WHEEL_ITEMS = 8;

const ROLES = ["Frontend developer", "Interaction design", "Fontys ICT"];

export function Hero({ projects }: { projects: Project[] }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)", true);
  // Short laptop screens: smaller folders, so the fanned cards stay clear of the intro text
  const isShort = useMediaQuery("(max-height: 820px)");
  const count = projects.length;
  const repeats = Math.max(1, Math.ceil(MIN_WHEEL_ITEMS / count));

  const wheelItems = useMemo<WheelCarouselItem[]>(
    () =>
      Array.from({ length: count * repeats }, (_, i) => {
        const project = projects[i % count]!;
        return { label: project.title, image: project.images[0]?.src ?? "", color: "#C1121F" };
      }),
    [projects, count, repeats],
  );

  const [active, setActive] = useState(0);
  const [wheelIndex, setWheelIndex] = useState(0);

  const handleWheelChange = useCallback(
    (_item: WheelCarouselItem, index: number) => {
      setWheelIndex(index);
      setActive(index % count);
    },
    [count],
  );

  // Pick the copy of the project in the repeated wheel list that is closest
  // to where the wheel is now, so it turns the short way.
  const handleFolderChange = useCallback(
    (index: number) => {
      setActive(index);
      setWheelIndex((current) => {
        const total = count * repeats;
        let best = index;
        let bestDistance = Infinity;
        for (let r = 0; r < repeats; r++) {
          const candidate = index + r * count;
          const raw = Math.abs(candidate - current);
          const distance = Math.min(raw, total - raw);
          if (distance < bestDistance) {
            best = candidate;
            bestDistance = distance;
          }
        }
        return best;
      });
    },
    [count, repeats],
  );

  const activeProject = projects[wrapIndex(active, count)]!;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate mx-auto grid w-full max-w-[1440px] grid-cols-1 overflow-x-clip px-4 pb-10 sm:px-8 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_minmax(320px,30%)] lg:pb-0"
    >
      <div className="relative flex flex-col">
        {/* Name: the page title, behind the photo */}
        <NameSpotlight id="hero-title" first="Eugene" last="Chivurayise" className="relative z-0 pt-6 lg:pt-[2svh]" />

        {/* Intro strip: under the name, left of the photo, above the folders' fan room */}
        <div className="relative z-30 mt-6 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8 lg:mt-4 lg:max-w-[min(56%,620px)]">
          <div>
            <p className="flex flex-wrap gap-x-2 text-[11px] font-semibold tracking-[0.12em] uppercase">
              {ROLES.map((role, i) => (
                <Fragment key={role}>
                  {i > 0 && (
                    <span aria-hidden="true" className="text-flag">
                      /
                    </span>
                  )}
                  <span>{role}</span>
                </Fragment>
              ))}
            </p>
            <hr className="my-2.5 h-0.5 w-12 border-0 bg-flag" />
            <p className="text-sm leading-relaxed text-muted-foreground xl:text-base">
              I build expressive, accessible web experiences with React, TypeScript and thoughtful interaction design.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold sm:flex-col">
            <li>
              <a href="#work" className="underline decoration-flag decoration-2 underline-offset-4 hover:text-flag">
                View work
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Kilrlongbow"
                className="underline decoration-flag decoration-2 underline-offset-4 hover:text-flag"
              >
                GitHub
              </a>
            </li>
            <li>
              <Link href="/about" className="underline decoration-flag decoration-2 underline-offset-4 hover:text-flag">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="underline decoration-flag decoration-2 underline-offset-4 hover:text-flag">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/*
          Photo and folders. On phones the photo stands behind the folders; from
          lg it is placed against the whole column, in front of the name.
        */}
        <div className="relative flex min-h-[440px] flex-col lg:static lg:min-h-0 lg:flex-1 lg:pb-4">
          <div className="pointer-events-none absolute bottom-0 right-0 z-10 h-full w-[60%] lg:right-[2%] lg:h-[88%] lg:w-[48%]">
            <Image
              src="/images/me-cutout.png"
              alt="Eugene Chivurayise"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 60vw"
              className="object-contain object-bottom"
            />
          </div>

          {/* Folder row: its cards fan up over the name and photo, never over text */}
          <div id="work" className="relative z-20 mt-auto scroll-mt-24 lg:mt-0 lg:min-h-[230px] lg:flex-1">
            <div className="lg:absolute lg:inset-x-0 lg:bottom-0">
              <FolderRow
                projects={projects}
                activeIndex={active}
                onActiveChange={handleFolderChange}
                spacing={isDesktop ? (isShort ? 130 : 175) : 104}
                grow={isDesktop ? 0.6 : 0.45}
                folderScale={isDesktop ? (isShort ? 0.7 : 1) : 0.72}
                reach={isDesktop ? 3 : 2}
                className={isDesktop ? (isShort ? "h-[300px]" : "h-[400px]") : "h-[300px]"}
              />
              <div className="relative z-30 mt-1 flex justify-center">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="font-heading inline-flex min-h-11 items-center gap-2 rounded-full bg-space px-5 py-2 text-lg text-papaya transition-colors hover:bg-flag"
                >
                  Open {activeProject.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Project list */}
      <div className="relative z-10 h-[320px] lg:h-auto">
        <WheelCarousel
          items={wheelItems}
          activeIndex={wheelIndex}
          onActiveChange={handleWheelChange}
          ariaLabel="Projects"
          mode="custom"
          background="transparent"
          textColor="rgba(0, 48, 73, 0.38)"
          markerSize={12}
          markerGap={14}
          photoWidth={0}
          apexInset={isDesktop ? 14 : 22}
          radius={isDesktop ? 520 : 340}
          spacing={isDesktop ? 12 : 13}
          visibleItems={4}
          edgeFadeSize={18}
          className="min-h-0"
          itemClassName="font-heading text-[clamp(2.25rem,4.4vw,4.25rem)]"
        />
      </div>

      {/* Plain links for screen readers and when scripts fail */}
      <nav aria-label="All projects" className="sr-only">
        <ul>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
