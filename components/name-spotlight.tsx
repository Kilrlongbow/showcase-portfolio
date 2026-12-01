"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/lib/use-media-query";

const SPOTLIGHT_QUERY =
  "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** How far outside the name the spotlight still opens, in px */
const REACH = 140;

type Props = {
  id: string;
  first: string;
  last: string;
  className?: string;
};

/**
 * The two-line name in giant type: the first name in red on the left, the
 * last name in navy on the right. With a mouse, a circle follows the cursor
 * over the name and shows the letters as outlines inside it, like a light
 * passed over a printer's proof.
 */
export function NameSpotlight({ id, first, last, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const spotlight = useMediaQuery(SPOTLIGHT_QUERY);

  useEffect(() => {
    const el = ref.current;
    if (!spotlight || !el) return;

    let frame = 0;
    let pointer = { x: 0, y: 0 };

    const apply = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const x = pointer.x - rect.left;
      const y = pointer.y - rect.top;
      const near = x > -REACH && x < rect.width + REACH && y > -REACH && y < rect.height + REACH;
      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
      el.dataset.spot = near ? "on" : "off";
    };

    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      el.dataset.spot = "off";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [spotlight]);

  const lines = (
    <>
      <span className="name-first block text-flag">{first}</span>
      <span className="name-last block text-space">{last}</span>
    </>
  );

  return (
    <div ref={ref} data-spot="off" className={cn("name-spot name-lockup grid", spotlight && "is-active", className)}>
      <h1 id={id} className="name-base font-heading [grid-area:1/1]">
        <span className="sr-only">{`${first} ${last}`}</span>
        <span aria-hidden="true">{lines}</span>
      </h1>
      {spotlight && (
        <div aria-hidden="true" className="name-outline font-heading [grid-area:1/1]">
          {lines}
        </div>
      )}
    </div>
  );
}
