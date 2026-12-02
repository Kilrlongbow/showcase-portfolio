"use client"

// Flash card wall. The hand-off motion is adapted from Assistant Wall by Louis Studios
// (https://studios.lou15.com/?ref=21st-code); the cards are redrawn as Kauwe Bende flash cards.

import * as React from "react"
import { Bird, Egg, Feather } from "lucide-react"

/* A staggered wall of flash cards. Every few seconds the wall hands the centre to the
   next card: the cards above leave first, each a beat after the one above it, with a
   vertical motion blur that resolves into crisp type as the card settles. Layout units
   are "stage px" (an 864 px tall stage), scaled to the height of the component. */

export type FlashCardCategory = "positive" | "reflective" | "future" | "competitive"
export type FlashCardSymbol = "crow" | "feather" | "stick" | "egg"

export interface FlashCard {
  question: string
  category: FlashCardCategory
  symbol: FlashCardSymbol
}

export interface FlashCardWallProps {
  cards: FlashCard[]
  /** Seconds between automatic hand-offs to the next card. 0 turns auto-advance off. */
  interval?: number
  /** Playback speed of the hand-off motion. 1 is the reference timing, 2 is twice as fast. */
  speed?: number
  /** Backdrop colours */
  background?: string
  glow?: string
  haze?: string
  /** Small name printed at the foot of every card */
  deckName?: string
  /** Purely visual wall: cards are not keyboard stops (provide the content another way). Clicking still works. */
  decorative?: boolean
  onSelect?: (index: number, card: FlashCard) => void
  className?: string
  style?: React.CSSProperties
}

/** Category colours taken from the printed Kauwe Bende cards */
export const CATEGORY_STYLE: Record<FlashCardCategory, { label: string; bg: string; ink: string }> = {
  positive: { label: "Positive", bg: "#FFE11A", ink: "#17172B" },
  reflective: { label: "Reflective", bg: "#3F7DF6", ink: "#17172B" },
  future: { label: "Future", bg: "#6BE33F", ink: "#17172B" },
  competitive: { label: "Competitive", bg: "#F2302C", ink: "#17172B" },
}

// ---------- geometry (stage px, 864 px tall stage) ----------
const STAGE_H = 864
const CW = 340 // card width
const CH = 440 // card height
const RAD = 26 // card corner radius
const COLP = 410 // column pitch
const ROWP = 515 // row pitch
const ODD = -ROWP / 2 // vertical offset of odd columns
const CY = 1

// ---------- hand-off motion (reference frames at 30 fps, displacement in stage px) ----------
// A: global settle before the move, F: each card's own fast move, S: the long glide into place.
const A_T = [0, 0.1, 0.2, 0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.3, 2.7, 3.1, 3.5, 3.9, 4.4, 4.9, 5.4, 5.9, 6.6, 7.3, 8.1, 8.9, 9.9, 10.9, 11.9, 12.8, 13.9, 15, 16.4, 17.7, 19.4, 21, 22.4, 23.8, 24.6, 25.5, 25.8, 26]
const F_T = [0, -3.8, -8.7, -16.1, -27, -41, -59, -80.6, -106.2, -134.4, -163.8, -193.8, -223, -251.8, -278.2, -302.3, -324, -343.9, -362.5, -379.5, -395, -409.4, -422.5, -434.3, -444.4, -453.2, -460.8, -467.5, -473.2, -478, -482, -485.2, -487.8, -489.7, -490.8, -491.3]
const S_T = [0, -0.3, -0.5, -0.8, -1, -1.4, -1.8, -2.3, -2.8, -3.4, -3.9, -4.6, -5.2, -5.9, -6.6, -7.4, -8.1, -8.9, -9.7, -10.5, -11.3, -12.1, -12.9, -13.7, -14.5, -15.3, -16.1, -16.8, -17.5, -18.3, -19.1, -19.8, -20.5, -21.3, -22, -22.6, -23.3, -24, -24.6, -25.3, -25.9, -26.5, -27.1, -27.7, -28.3, -28.8, -29.4, -29.9, -30.5, -30.9, -31.5, -31.9, -32.4, -32.8, -33.3, -33.6, -34, -34.4, -34.7, -35.1, -35.4, -35.7, -36.1, -36.4, -36.7, -37, -37.3, -37.6, -37.9, -38.1, -38.4, -38.7, -39, -39.2, -39.5, -39.7, -40, -40.2, -40.4, -40.7, -40.9, -41.1, -41.3, -41.5, -41.8, -42, -42.2, -42.4, -42.5, -42.7, -42.9, -43.1, -43.3, -43.5, -43.6, -43.8, -44, -44.1, -44.3, -44.4, -44.6, -44.8, -44.9, -45, -45.2, -45.3, -45.5, -45.6, -45.7, -45.9, -46, -46.1, -46.2, -46.4, -46.5, -46.6, -46.7, -46.8, -46.9, -47, -47.1, -47.2, -47.3, -47.4, -47.5, -47.6, -47.7, -47.8, -47.9, -48, -48.1, -48.1, -48.2, -48.3, -48.4, -48.5, -48.5, -48.6, -48.7, -48.8, -48.8, -48.9, -49, -49, -49.1, -49.2, -49.2, -49.3, -49.3, -49.4, -49.4, -49.5, -49.5, -49.6, -49.7, -49.7, -49.8, -49.8, -49.8, -49.9, -49.9, -50, -50, -50.1, -50.1, -50.1, -50.2, -50.2, -50.3, -50.3, -50.3, -50.4, -50.4, -50.4, -50.5, -50.5, -50.5, -50.5, -50.6, -50.6, -50.6, -50.6, -50.7, -50.7]
const F_START = 25
const S_START = 60
const TOTAL = -516
const T_END = S_START + S_T.length - 1
const LAG = 12.8 // frames of lag per row pitch further back along the motion
const BLUR_K = 0.17 // motion blur sigma per px/frame of speed

function lookup(tab: number[], x: number) {
  if (x <= 0) return tab[0]
  const n = tab.length - 1
  if (x >= n) return tab[n]
  const i = Math.floor(x)
  const f = x - i
  return tab[i] + (tab[i + 1] - tab[i]) * f
}
function prog(t: number, d: number) {
  if (t <= 0) return 0
  if (t >= T_END && t - F_START - d >= F_T.length) return 1
  return (lookup(A_T, t) + lookup(F_T, t - F_START - d) + lookup(S_T, t - S_START)) / TOTAL
}

type Move = { t0: number; dx: number; dy: number; bx: number; by: number }
type Cell = { c: number; r: number; key: string }

const isOdd = (c: number) => Math.abs(c) % 2 === 1
const cellX = (c: number) => c * COLP
const cellY = (c: number, r: number) => r * ROWP + (isOdd(c) ? ODD : 0)
const mod = (a: number, n: number) => ((a % n) + n) % n

/** Which card a cell shows. With 16 cards this keeps repeats out of view and neighbours in different colours */
function pickCard(n: number, c: number, r: number) {
  if (!n) return -1
  return mod(r * 14 + c * 5, n)
}

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])
  return reduced
}

function SymbolIcon({ symbol, size, color }: { symbol: FlashCardSymbol; size: number; color: string }) {
  if (symbol === "crow") return <Bird size={size} color={color} strokeWidth={2.2} aria-hidden="true" />
  if (symbol === "feather") return <Feather size={size} color={color} strokeWidth={2.2} aria-hidden="true" />
  if (symbol === "egg") return <Egg size={size} color={color} strokeWidth={2.2} aria-hidden="true" />
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
      <path d="M5 20 L19 4 M11 13 L15 14.5 M9.5 15 L8 11" />
    </svg>
  )
}

export function FlashCardWall({
  cards,
  interval = 3,
  speed = 2,
  background = "#17172B",
  glow = "#DF58C1",
  haze = "#614DAA",
  deckName = "Kauwe Bende",
  decorative = false,
  onSelect,
  className,
  style,
}: FlashCardWallProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [size, setSize] = React.useState({ w: 720, h: 864 })
  const [cells, setCells] = React.useState<Cell[]>([])
  const uid = "fw" + React.useId().replace(/[^a-zA-Z0-9]/g, "")

  type CardEls = { root: HTMLDivElement; inner: HTMLDivElement; blur: SVGFEGaussianBlurElement | null }
  const els = React.useRef(new Map<string, CardEls>())
  const st = React.useRef({
    clock: 0,
    last: -1,
    moves: [] as Move[],
    base: { x: 0, y: 0 }, // offset of finished moves
    target: { x: 0, y: 0 }, // offset once every move has finished
    focus: { c: 0, r: 0 },
    nextAuto: interval > 0 ? interval : Infinity,
    hover: "",
    hoverAmt: new Map<string, number>(),
    cellKey: "",
  })
  // Latest props for the animation loop, synced after each render
  const props = React.useRef({ interval, speed, reduced, onSelect, cards })
  React.useLayoutEffect(() => {
    props.current = { interval, speed, reduced, onSelect, cards }
  })

  const s = size.h / STAGE_H
  const wr = size.w / s // stage width in stage px

  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) setSize({ w: r.width, h: r.height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // auto timer follows the interval prop
  React.useEffect(() => {
    const S = st.current
    S.nextAuto = interval > 0 ? (S.moves.length ? S.moves[S.moves.length - 1].t0 : 0) + interval : Infinity
    if (S.nextAuto < S.clock) S.nextAuto = S.clock + interval
  }, [interval])

  const neededCells = React.useCallback((): Cell[] => {
    const S = st.current
    const halfW = wr / 2 + CW
    const halfH = STAGE_H / 2 + CH
    const offs = [S.base, S.target, ...S.moves.map((m) => ({ x: m.bx, y: m.by }))]
    const xs = offs.map((o) => o.x)
    const ys = offs.map((o) => o.y)
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys)
    const out: Cell[] = []
    const c0 = Math.floor((-halfW - maxX) / COLP), c1 = Math.ceil((halfW - minX) / COLP)
    for (let c = c0; c <= c1; c++) {
      const x = cellX(c)
      if (x + maxX < -halfW || x + minX > halfW) continue
      const oy = isOdd(c) ? ODD : 0
      const r0 = Math.floor((-halfH - maxY - oy) / ROWP) - 1
      const r1 = Math.ceil((halfH - minY - oy) / ROWP) + 1
      for (let r = r0; r <= r1; r++) out.push({ c, r, key: c + ":" + r })
    }
    return out
  }, [wr])

  const frameRef = React.useRef<() => void>(() => {})

  const select = React.useCallback((c: number, r: number) => {
    const S = st.current
    const P = props.current
    const dx = -(cellX(c) + S.target.x)
    const dy = -(cellY(c, r) + S.target.y)
    S.focus = { c, r }
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      const t0 = P.reduced ? S.clock - 1e5 : S.clock
      S.moves.push({ t0, dx, dy, bx: S.target.x, by: S.target.y })
      S.target = { x: S.target.x + dx, y: S.target.y + dy }
    }
    if (P.interval > 0) S.nextAuto = S.clock + P.interval
    if (P.reduced) requestAnimationFrame(() => frameRef.current())
    const i = pickCard(P.cards.length, c, r)
    if (i >= 0 && P.onSelect) P.onSelect(i, P.cards[i])
  }, [])

  // per-frame layout
  const frame = React.useCallback(() => {
    const S = st.current
    const P = props.current
    if (!P.reduced) {
      let guard = 0
      while (S.clock >= S.nextAuto && guard++ < 50) {
        const t0 = S.nextAuto
        S.focus = { c: S.focus.c, r: S.focus.r + 1 }
        const dy = -(cellY(S.focus.c, S.focus.r) + S.target.y)
        const dx = -(cellX(S.focus.c) + S.target.x)
        S.moves.push({ t0, dx, dy, bx: S.target.x, by: S.target.y })
        S.target = { x: S.target.x + dx, y: S.target.y + dy }
        S.nextAuto += P.interval > 0 ? P.interval : Infinity
      }
    }
    const fps = 30 * Math.max(0.05, P.speed)
    while (S.moves.length) {
      const m = S.moves[0]
      const tf = (S.clock - m.t0) * fps
      if (tf > T_END + 80 || P.reduced) {
        S.base = { x: S.base.x + m.dx, y: S.base.y + m.dy }
        S.moves.shift()
      } else break
    }
    const need = neededCells()
    const key = need.map((n) => n.key).join("|")
    if (key !== S.cellKey) {
      S.cellKey = key
      setCells(need)
    }
    const pos = (c: number, r: number, clock: number) => {
      let x = cellX(c) + S.base.x
      let y = cellY(c, r) + S.base.y
      for (const m of S.moves) {
        const len = Math.hypot(m.dx, m.dy) || 1
        const px = cellX(c) + m.bx, py = cellY(c, r) + m.by
        const ahead = -(px * m.dx + py * m.dy) / len
        const d = Math.max(-24, Math.min(80, (LAG * ahead) / ROWP))
        const g = prog((clock - m.t0) * fps, d)
        x += m.dx * g
        y += m.dy * g
      }
      return [x, y]
    }
    const dt = 0.5 / fps
    for (const cell of need) {
      const e = els.current.get(cell.key)
      if (!e) continue
      const [x, y] = pos(cell.c, cell.r, S.clock)
      const [x0, y0] = pos(cell.c, cell.r, S.clock - dt)
      const vx = Math.abs(x - x0) * 2, vy = Math.abs(y - y0) * 2
      const h0 = S.hoverAmt.get(cell.key) || 0
      const h = h0 + ((S.hover === cell.key ? 1 : 0) - h0) * 0.18
      if (Math.abs(h) > 0.001) S.hoverAmt.set(cell.key, h)
      else S.hoverAmt.delete(cell.key)
      const sharp = 1 - 0.85 * h
      const bx = vx * BLUR_K * Math.pow(vx / 15, 0.35) * sharp, by = vy * BLUR_K * Math.pow(vy / 15, 0.35) * sharp
      const lift = h * 10
      // A slight resting tilt per card, straightened on hover, so the wall reads as a spread deck
      const tilt = ((mod(cell.c * 7 + cell.r * 3, 5) - 2) * 0.9 * (1 - h)).toFixed(2)
      e.root.style.transform = `translate(${(wr / 2 + x - CW / 2).toFixed(2)}px, ${(STAGE_H / 2 + CY + y - CH / 2 - lift).toFixed(2)}px) rotate(${tilt}deg) scale(${(1 + h * 0.03).toFixed(4)})`
      e.root.style.zIndex = h > 0.01 ? "2" : "1"
      e.root.style.setProperty("--fw-hover", h.toFixed(3))
      if (e.blur && (bx > 0.05 || by > 0.05)) {
        e.blur.setAttribute("stdDeviation", `${bx.toFixed(2)} ${by.toFixed(2)}`)
        e.inner.style.filter = `url(#${uid}-${cell.key.replace(":", "_").replace(/-/g, "m")})`
      } else e.inner.style.filter = "none"
    }
  }, [neededCells, wr, uid])

  React.useLayoutEffect(() => {
    frameRef.current = frame
  })

  // animation loop, paused off screen, in hidden tabs and under reduced motion
  React.useEffect(() => {
    const S = st.current
    let raf = 0
    let visible = true
    let inView = true
    const loop = (now: number) => {
      if (S.last >= 0) S.clock += Math.max(0, now - S.last) / 1000
      S.last = now
      frame()
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (raf || !visible || !inView) return
      S.last = -1
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }
    const onVis = () => {
      visible = document.visibilityState !== "hidden"
      if (visible && !props.current.reduced) start()
      else stop()
    }
    document.addEventListener("visibilitychange", onVis)
    let io: IntersectionObserver | null = null
    if (rootRef.current) {
      io = new IntersectionObserver((en) => {
        inView = en[0]?.isIntersecting ?? true
        if (inView && !props.current.reduced) start()
        else stop()
      })
      io.observe(rootRef.current)
    }
    frame()
    if (!reduced) start()
    return () => {
      stop()
      io?.disconnect()
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [frame, reduced])

  React.useLayoutEffect(() => {
    frame()
  })

  const backdrop = [
    `radial-gradient(circle 700px at ${(wr - 40).toFixed(0)}px 40px, color-mix(in srgb, ${glow} 70%, transparent), color-mix(in srgb, ${glow} 25%, transparent) 40%, transparent 75%)`,
    `radial-gradient(ellipse 900px 600px at 10% 110%, color-mix(in srgb, ${haze} 60%, transparent), transparent 70%)`,
    background,
  ].join(", ")

  const card = (cell: Cell) => {
    const i = pickCard(cards.length, cell.c, cell.r)
    const item = cards[i]
    if (!item) return null
    const look = CATEGORY_STYLE[item.category]
    const fid = `${uid}-${cell.key.replace(":", "_").replace(/-/g, "m")}`
    return (
      <div
        key={cell.key}
        ref={(el) => {
          if (el) {
            els.current.set(cell.key, {
              root: el,
              inner: el.firstElementChild as HTMLDivElement,
              blur: el.querySelector("feGaussianBlur"),
            })
          } else els.current.delete(cell.key)
        }}
        role={decorative ? undefined : "button"}
        tabIndex={decorative ? -1 : 0}
        aria-label={decorative ? undefined : `${look.label}: ${item.question}`}
        onPointerEnter={() => (st.current.hover = cell.key)}
        onPointerLeave={() => {
          if (st.current.hover === cell.key) st.current.hover = ""
        }}
        onClick={() => select(cell.c, cell.r)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            select(cell.c, cell.r)
          }
        }}
        style={{ position: "absolute", left: 0, top: 0, width: CW, height: CH, willChange: "transform", cursor: "pointer", outline: "none", transformOrigin: "50% 50%" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: RAD,
            background: look.bg,
            color: look.ink,
            padding: 18,
            boxShadow: "0 24px 40px -18px rgba(6, 4, 20, calc(0.55 + var(--fw-hover, 0) * 0.2)), inset 0 0 0 2px rgba(255,255,255,0.35)",
          }}
        >
          {/* white face of the card, like the printed deck */}
          <div
            style={{
              position: "relative",
              height: "100%",
              borderRadius: RAD - 8,
              background: "#FFFFFF",
              border: `3px solid ${look.ink}`,
              display: "flex",
              flexDirection: "column",
              padding: "22px 24px 20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  background: look.bg,
                  border: `2px solid ${look.ink}`,
                  borderRadius: 999,
                  padding: "6px 14px",
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.6,
                  textTransform: "uppercase",
                }}
              >
                {look.label}
              </span>
              <SymbolIcon symbol={item.symbol} size={38} color={look.ink} />
            </div>
            <p
              style={{
                margin: "auto 0",
                fontSize: 34,
                lineHeight: 1.12,
                fontWeight: 800,
                letterSpacing: -0.4,
                textWrap: "balance",
              }}
            >
              {item.question}
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 14, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", opacity: 0.7 }}>
              <span>{deckName}</span>
              <span style={{ transform: "rotate(180deg)", display: "inline-flex" }}>
                <SymbolIcon symbol={item.symbol} size={24} color={look.ink} />
              </span>
            </div>
          </div>
          <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
            <filter id={fid} x="-20%" y="-25%" width="140%" height="150%" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation="0 0" />
            </filter>
          </svg>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className={className}
      style={{ position: "relative", overflow: "hidden", width: "100%", height: "100%", minHeight: 360, background, isolation: "isolate", fontFamily: "var(--font-inter), system-ui, sans-serif", ...style }}
    >
      <div style={{ position: "absolute", left: 0, top: 0, width: wr, height: STAGE_H, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", inset: 0, background: backdrop }} />
        {cells.map(card)}
      </div>
    </div>
  )
}

export default FlashCardWall
