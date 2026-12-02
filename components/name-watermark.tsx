"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/lib/use-media-query";

const SPOTLIGHT_QUERY =
  "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** How far outside the name the spotlight still opens, in px */
const REACH = 140;

/**
 * The name as a faint two-line watermark. With a mouse, a circle follows the
 * cursor over it and shows the letters as outlines inside it, like a light
 * passed over a printer's proof. The watermark sits behind the photo and
 * folders, so the cursor is tracked on the window rather than on the element.
 */
export function NameWatermark({ className }: { className?: string }) {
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
      // Far away and already closed: leave the masks alone so the big name is not repainted
      if (!near && el.dataset.spot === "off") return;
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
      <span className="name-first block">Eugene</span>
      <span className="name-last block">Chivurayise</span>
    </>
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-spot="off"
      className={cn(
        "name-spot name-lockup name-watermark font-heading pointer-events-none absolute left-0 z-0 grid select-none",
        spotlight && "is-active",
        className,
      )}
    >
      <p className="name-base text-steel/15 [grid-area:1/1]">{lines}</p>
      {spotlight && <p className="name-outline text-steel/70 [grid-area:1/1]">{lines}</p>}
    </div>
  );
}
