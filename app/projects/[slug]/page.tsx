import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ReelCaseStudy } from "@/components/projects/reel-case-study";
import { WallCaseStudy } from "@/components/projects/wall-case-study";
import { disciplines, getProject, isPlaceholder, projects } from "@/data/projects";
import { FullWidthDivider } from "@/components/projects/full-width-divider";
import { ProjectTile } from "@/components/projects/project-tile";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length]!;
  const next = projects[(index + 1) % projects.length]!;
  // The other projects, starting with the next one, for the grid at the end
  const others = Array.from({ length: projects.length - 1 }, (_, i) => projects[(index + 1 + i) % projects.length]!).slice(0, 3);
  const discipline = disciplines.find((d) => d.id === project.discipline);

  return (
    <article className="relative isolate mx-auto w-full max-w-6xl px-4 pb-20 sm:px-8">
      {/* Fixed backdrop: stays still while the case study scrolls over it */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden will-change-transform">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 85% 10%, color-mix(in oklab, ${project.color} 18%, transparent), transparent 70%), radial-gradient(ellipse 70% 50% at 0% 100%, color-mix(in oklab, ${project.color} 12%, transparent), transparent 70%)`,
          }}
        />
        <p
          className="font-heading absolute -bottom-[0.18em] -right-[0.04em] select-none text-[24vw] leading-none whitespace-nowrap"
          style={{ color: `color-mix(in oklab, ${project.color} 9%, transparent)` }}
        >
          {project.title}
        </p>
      </div>

      {/* Where you are, and the way back to the overview */}
      <nav aria-label="Breadcrumb" className="pt-6 text-sm">
        <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
          <li>
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-1.5 hover:text-flag">
              <ArrowLeft aria-hidden="true" className="size-4" />
              All projects
            </Link>
          </li>
          {discipline && (
            <li className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {discipline.label}
            </li>
          )}
          <li className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-foreground">
              {project.title}
            </span>
          </li>
        </ol>
      </nav>

      {project.caseStudy ? (
        <>
          <header className="pt-6 pb-10 sm:pb-14">
            <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              {project.caseStudy.kicker}
              <span aria-hidden="true" className="mx-2 text-flag">
                /
              </span>
              {project.caseStudy.year}
            </p>
            <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <h1 className="font-heading text-6xl sm:text-8xl lg:text-9xl" style={{ color: project.ink }}>
                {project.title}.
              </h1>
              <p className="font-heading text-2xl sm:text-3xl lg:pb-4">{project.caseStudy.tagline}</p>
            </div>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed">{project.summary}</p>
            <div className="mt-8 flex flex-col gap-6 border-t border-border pt-6 lg:flex-row lg:items-end lg:justify-between">
              <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
                {project.caseStudy.facts.map(({ term, value }) => (
                  <div key={term}>
                    <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{term}</dt>
                    <dd className="mt-1 font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              {project.caseStudy.links && (
              <ul className="flex flex-wrap gap-3">
                {project.caseStudy.links.map((link, i) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none",
                        i === 0
                          ? "bg-space text-papaya hover:bg-flag"
                          : "border border-border hover:border-space hover:text-flag",
                      )}
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              )}
            </div>
          </header>
          {project.caseStudy.wall ? (
            <WallCaseStudy caseStudy={project.caseStudy} color={project.color} ink={project.ink} />
          ) : (
            <ReelCaseStudy caseStudy={project.caseStudy} color={project.color} ink={project.ink} />
          )}
        </>
      ) : (
        <>
          <header className="pt-6 pb-12 text-center sm:pb-16" style={{ "--folder": project.color } as React.CSSProperties}>
            <h1 className="font-heading text-6xl sm:text-8xl lg:text-9xl" style={{ color: project.ink }}>
              {project.title}
            </h1>
            {!isPlaceholder(project.summary) && (
              <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed">{project.summary}</p>
            )}
            <dl className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
              {[
                ["Role", project.meta.role],
                ["Stack", project.meta.stack],
                ["Duration", project.meta.duration],
              ].map(([term, value]) => (
                <div key={term} className="border-t-4 pt-2" style={{ borderColor: project.color }}>
                  <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{term}</dt>
                  <dd className="mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </header>

          <div className="flex flex-col">
            {project.sections.map((section, i) => (
              <section
                key={section.heading}
                className="reveal grid grid-cols-1 items-center gap-6 py-6 md:grid-cols-2 md:gap-10 md:py-10"
              >
                {section.image && (
                  <div
                    className={cn(
                      "relative aspect-[4/3] w-full overflow-hidden rounded-xl",
                      i % 2 === 1 && "md:order-2",
                    )}
                  >
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      unoptimized={section.image.src.endsWith(".svg")}
                      className={section.image.fit === "contain" ? "object-contain p-3 mix-blend-multiply" : "object-cover"}
                    />
                  </div>
                )}
                <div className={cn("rounded-xl bg-background p-6 md:p-8", i % 2 === 1 && "md:order-1")}>
                  <h2 className="font-heading text-3xl sm:text-4xl">{section.heading}</h2>
                  <p className="mt-3 text-lg leading-relaxed">{section.body}</p>
                </div>
              </section>
            ))}
          </div>
        </>
      )}

      {/* Previous and next, then a grid of other projects to keep exploring */}
      <nav aria-label="Previous and next project" className="mt-16 grid grid-cols-2 gap-4">
        <Link
          href={`/projects/${previous.slug}`}
          className="group rounded-xl border border-border bg-background p-4 transition-colors hover:border-space sm:p-6 motion-reduce:transition-none"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            <ArrowLeft aria-hidden="true" className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            Previous
          </span>
          <span className="font-heading mt-1 block text-2xl group-hover:text-flag sm:text-3xl">{previous.title}</span>
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="group rounded-xl border border-border bg-background p-4 text-right transition-colors hover:border-space sm:p-6 motion-reduce:transition-none"
        >
          <span className="flex items-center justify-end gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Next
            <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="font-heading mt-1 block text-2xl group-hover:text-flag sm:text-3xl">{next.title}</span>
        </Link>
      </nav>

      {others.length > 0 && (
        <section aria-labelledby="more-projects" className="mt-16">
          <div className="flex items-end justify-between gap-4 pb-4">
            <h2 id="more-projects" className="font-heading text-4xl">
              More projects
            </h2>
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-1.5 text-sm hover:text-flag">
              View all
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <FullWidthDivider />
          <ul className="-mx-3 mt-4 grid gap-2 md:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug}>
                <ProjectTile project={other} className="bg-background" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
