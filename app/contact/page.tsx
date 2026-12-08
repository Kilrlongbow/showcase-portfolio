import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
};

const intro = [
  "I'm always interested in meeting new people, exchanging ideas and exploring opportunities to create something together.",
  "I'm currently looking for an internship where I can further develop my skills in design, development and creative technology while contributing to meaningful work.",
  "I'm also open to creative collaborations, interesting conversations and opportunities that allow me to explore something different.",
  "Whether you have an opportunity in mind, an idea you'd like to discuss or simply want to connect, I'd be happy to hear from you.",
];

const channels = [
  { label: "Email", value: "euchivurayise@gmail.com", href: "mailto:euchivurayise@gmail.com" },
  { label: "GitHub", value: "github.com/Kilrlongbow", href: "https://github.com/Kilrlongbow" },
  { label: "LinkedIn", value: "Add your LinkedIn URL", href: "https://www.linkedin.com/" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-8 md:py-20">
      <h1 className="font-heading text-5xl text-balance sm:text-7xl">Good things start with a conversation.</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed">
        {intro.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <p className="text-lg font-medium">Tell me a little about yourself and what you have in mind.</p>
        <a
          href="mailto:euchivurayise@gmail.com"
          className="font-heading inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-space px-5 py-2 text-lg text-papaya transition-colors hover:bg-flag"
        >
          Let&apos;s Talk
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <ul className="mt-12 divide-y divide-border border-y border-border">
        {channels.map((channel) => (
          <li key={channel.label}>
            <a
              href={channel.href}
              className="group flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <span className="font-heading text-4xl group-hover:text-flag sm:text-5xl">{channel.label}</span>
              <span className="text-muted-foreground group-hover:text-foreground">{channel.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
