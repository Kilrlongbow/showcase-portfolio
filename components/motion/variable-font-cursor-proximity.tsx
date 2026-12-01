"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";

type Falloff = "linear" | "exponential" | "gaussian";

type Props = {
  children: string;
  containerRef: RefObject<HTMLElement | null>;
  fromFontVariationSettings: string;
  toFontVariationSettings: string;
  /** Distance in px from a letter's centre at which the effect fades out */
  radius?: number;
  falloff?: Falloff;
  className?: string;
};

/** "'wght' 300, 'slnt' 0" → Map { wght: 300, slnt: 0 } */
function parseSettings(settings: string) {
  const axes = new Map<string, number>();
  for (const [, axis, value] of settings.matchAll(/['"](\w{4})['"]\s+(-?[\d.]+)/g)) {
    axes.set(axis, Number(value));
  }
  return axes;
}

function strength(distance: number, radius: number, falloff: Falloff) {
  if (distance >= radius) return 0;
  const t = distance / radius;
  if (falloff === "exponential") return (1 - t) ** 2;
  if (falloff === "gaussian") return Math.exp(-((t * 2) ** 2) / 2);
  return 1 - t;
}

/**
 * Splits its text into letters and interpolates each letter's font axes
 * between `from` and `to` based on how close the cursor is. A `wght` axis is
 * also applied as `font-weight`, so static font families that ship several
 * weights (like Barlow Condensed) step through them too.
 */
export function VariableFontCursorProximity({
  children,
  containerRef,
  fromFontVariationSettings,
  toFontVariationSettings,
  radius = 50,
  falloff = "linear",
  className,
}: Props) {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const from = useMemo(() => parseSettings(fromFontVariationSettings), [fromFontVariationSettings]);
  const to = useMemo(() => parseSettings(toFontVariationSettings), [toFontVariationSettings]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let pointer: { x: number; y: number } | null = null;

    const apply = () => {
      frame = 0;
      for (const letter of letterRefs.current) {
        if (!letter) continue;
        let s = 0;
        if (pointer) {
          const rect = letter.getBoundingClientRect();
          const dx = pointer.x - (rect.left + rect.width / 2);
          const dy = pointer.y - (rect.top + rect.height / 2);
          s = strength(Math.hypot(dx, dy), radius, falloff);
        }
        const parts: string[] = [];
        for (const [axis, start] of from) {
          const value = start + ((to.get(axis) ?? start) - start) * s;
          parts.push(`'${axis}' ${value}`);
          if (axis === "wght") letter.style.fontWeight = String(Math.round(value / 100) * 100);
        }
        letter.style.fontVariationSettings = parts.join(", ");
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };

    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    return () => {
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [containerRef, from, to, radius, falloff]);

  const fromWeight = from.get("wght");

  return (
    <span className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {Array.from(children).map((char, i) => (
          <span
            key={i}
            ref={(el) => {
              letterRefs.current[i] = el;
            }}
            className="whitespace-pre"
            style={{
              fontVariationSettings: fromFontVariationSettings,
              fontWeight: fromWeight !== undefined ? Math.round(fromWeight / 100) * 100 : undefined,
            }}
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}
