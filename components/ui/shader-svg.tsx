"use client"

import { MeshGradient } from "@paper-design/shaders-react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"
import { useEffect, useId, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/* A soft blob filled with a moving mesh gradient, with two eyes that follow the
   cursor and blink now and then. Built for low cost:
   - the eyes move through motion values, so the pointer never re-renders React;
   - the gradient (WebGL) pauses when the blob is off screen or motion is reduced;
   - the blob shape is a CSS clip path, which avoids a canvas inside SVG <foreignObject>. */

const W = 231
const H = 289
const BLOB =
  "M230.809 115.385V249.411C230.809 269.923 214.985 287.282 194.495 288.411C184.544 288.949 175.364 285.718 168.26 280C159.746 273.154 147.769 273.461 139.178 280.23C132.638 285.384 124.381 288.462 115.379 288.462C106.377 288.462 98.1451 285.384 91.6055 280.23C82.912 273.385 70.9353 273.385 62.2415 280.23C55.7532 285.334 47.598 288.411 38.7246 288.462C17.4132 288.615 0 270.667 0 249.359V115.385C0 51.6667 51.6756 0 115.404 0C179.134 0 230.809 51.6667 230.809 115.385Z"

/** How far the eyes may drift from their resting place, in blob units */
const MAX_OFFSET = 8

export interface MeshGradientSVGProps {
  /** Colours of the moving mesh gradient */
  colors?: string[]
  /** Colour of the eyes */
  eyeColor?: string
  className?: string
}

export function MeshGradientSVG({
  colors = ["#FFB3D9", "#87CEEB", "#4A90E2", "#2C3E50", "#1A1A2E"],
  eyeColor = "currentColor",
  className,
}: MeshGradientSVGProps) {
  const ref = useRef<HTMLDivElement>(null)
  const clipId = "blob" + useId().replace(/[^a-zA-Z0-9]/g, "")
  const reduceMotion = useReducedMotion()
  const [inView, setInView] = useState(false)

  const eyeX = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 })
  const eyeY = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 })

  // Only animate while the blob is on screen
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Eyes follow the cursor (throttled to one update per frame)
  useEffect(() => {
    if (reduceMotion || !inView) return
    let frame = 0
    let pointer = { x: 0, y: 0 }
    const apply = () => {
      frame = 0
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      const scale = W / rect.width
      const dx = (pointer.x - (rect.left + rect.width / 2)) * 0.08 * scale
      const dy = (pointer.y - (rect.top + rect.height / 2)) * 0.08 * scale
      eyeX.set(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dx)))
      eyeY.set(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dy)))
    }
    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY }
      if (!frame) frame = requestAnimationFrame(apply)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [reduceMotion, inView, eyeX, eyeY])

  const animate = inView && !reduceMotion

  return (
    <motion.div
      ref={ref}
      className={cn("relative mx-auto w-full max-w-sm", className)}
      animate={animate ? { y: [0, -8, 0], scaleY: [1, 1.08, 1] } : { y: 0, scaleY: 1 }}
      transition={animate ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
      style={{ transformOrigin: "top center", aspectRatio: `${W} / ${H}` }}
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id={clipId} clipPathUnits="objectBoundingBox">
          <path d={BLOB} transform={`scale(${1 / W} ${1 / H})`} />
        </clipPath>
      </svg>

      <div className="absolute inset-0" style={{ clipPath: `url(#${clipId})` }}>
        <MeshGradient
          colors={colors}
          speed={animate ? 1 : 0}
          maxPixelCount={360 * 450}
          className="h-full w-full"
        />
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        {[80, 150].map((cx) => (
          <motion.g key={cx} style={{ x: eyeX, y: eyeY }}>
            <ellipse
              cx={cx}
              cy={120}
              rx={20}
              ry={30}
              fill={eyeColor}
              className={animate ? "blob-blink" : undefined}
            />
          </motion.g>
        ))}
      </svg>
    </motion.div>
  )
}

export default MeshGradientSVG
