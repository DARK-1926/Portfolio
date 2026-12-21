"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion"
import { Pen } from "./ink"
import { ShapeEl, useReduce, type Shape } from "./kit"

/* ------------------------------------------------------------------ cutting mat (static, behind a section) */

/** Faint green cutting-mat grid with ruler ticks down the left edge. Static CSS only. */
export function Mat() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        backgroundImage: [
          // ruler ticks (left edge): long every 100px, short every 20px
          "repeating-linear-gradient(to bottom, rgb(17 57 44 / 0.28) 0 1px, transparent 1px 100px)",
          "repeating-linear-gradient(to bottom, rgb(17 57 44 / 0.16) 0 1px, transparent 1px 20px)",
          // grid: bold every 100px, fine every 20px
          "linear-gradient(to right, rgb(17 57 44 / 0.075) 1px, transparent 1px)",
          "linear-gradient(to bottom, rgb(17 57 44 / 0.075) 1px, transparent 1px)",
          "linear-gradient(to right, rgb(17 57 44 / 0.035) 1px, transparent 1px)",
          "linear-gradient(to bottom, rgb(17 57 44 / 0.035) 1px, transparent 1px)",
        ].join(","),
        backgroundSize: "26px 100%, 14px 100%, 100px 100px, 100px 100px, 20px 20px, 20px 20px",
        backgroundRepeat: "no-repeat, no-repeat, repeat, repeat, repeat, repeat",
        backgroundPosition: "14px 0, 14px 0, 0 0, 0 0, 0 0, 0 0",
      }}
    />
  )
}

/* ------------------------------------------------------------------ self-drawing doodles */

type Kind = "circle" | "underline" | "arrow"
const PATHS: Record<Kind, { d: string; box: string; vb: string; ar: string }> = {
  circle: {
    d: "M158 22C120 -2 38 4 14 40c-20 32 14 62 74 66 66 4 112-18 108-56C194 26 146 8 92 14",
    box: "-inset-x-[7%] -inset-y-[12%]",
    vb: "0 0 200 110",
    ar: "none",
  },
  underline: {
    d: "M4 12C40 4 78 16 116 8c30-6 52 4 80 0M20 24c34-6 70 4 104-2 22-4 40 0 58-2",
    box: "-bottom-[6%] left-0 h-[16%] w-full",
    vb: "0 0 200 30",
    ar: "none",
  },
  arrow: {
    d: "M6 8C30 6 64 20 78 52c6 14 4 26 0 36M60 76c8 6 14 10 19 14 4-8 7-16 10-26",
    box: "-top-[40%] -right-[24%] h-[46%] w-[34%] [transform:scaleX(-1)]",
    vb: "0 0 100 100",
    ar: "xMidYMid meet",
  },
}

/** Wraps content; as it scrolls into view a fountain pen draws a doodle over it (circle / underline / arrow).
 *  The pen is moved imperatively (no React state per frame) and fades out when the stroke is done. */
export function Draw({ kind, color = "#E8452C", children, className = "", box }: { kind: Kind; color?: string; children: ReactNode; className?: string; box?: string }) {
  const reduce = useReduce()
  const ref = useRef<HTMLSpanElement>(null)
  const path = useRef<SVGPathElement>(null)
  const pen = useRef<HTMLSpanElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.45"] })
  const off = useTransform(scrollYProgress, [0, 1], [1, 0])
  // Pen positions are sampled once (and on resize) relative to the host, then just looked up per frame,
  // so scrolling never forces a layout read.
  const pts = useRef<Float32Array | null>(null)
  useEffect(() => {
    const clear = () => { pts.current = null }
    window.addEventListener("resize", clear)
    return () => window.removeEventListener("resize", clear)
  }, [])
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const el = path.current, host = ref.current, pn = pen.current
    if (!el || !host || !pn || reduce) return
    const on = v > 0.01 && v < 0.99
    pn.style.opacity = on ? "1" : "0"
    if (!on) return
    if (!pts.current) {
      const m = el.getScreenCTM()
      if (!m) return
      const r = host.getBoundingClientRect()
      const L = el.getTotalLength()
      const a = new Float32Array(66)
      for (let i = 0; i <= 32; i++) {
        const q = el.getPointAtLength((i / 32) * L)
        const sp = new DOMPoint(q.x, q.y).matrixTransform(m)
        a[i * 2] = sp.x - r.left
        a[i * 2 + 1] = sp.y - r.top
      }
      pts.current = a
    }
    const a = pts.current
    const f = v * 32, i = Math.min(31, Math.floor(f)), t = f - i
    const x = a[i * 2] + (a[i * 2 + 2] - a[i * 2]) * t
    const y = a[i * 2 + 1] + (a[i * 2 + 3] - a[i * 2 + 1]) * t
    pn.style.transform = `translate3d(${x}px, ${y}px, 0)`
  })
  const P = PATHS[kind]
  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      {children}
      <svg aria-hidden="true" viewBox={P.vb} preserveAspectRatio={P.ar} className={`pointer-events-none absolute z-10 overflow-visible ${box ?? P.box}`} fill="none">
        <motion.path
          ref={path}
          d={P.d}
          pathLength={1}
          stroke={color}
          strokeWidth={kind === "underline" ? 5 : 4.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          style={{ strokeDasharray: 1, strokeDashoffset: reduce ? 0 : off }}
        />
      </svg>
      {!reduce && (
        <span ref={pen} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-20 opacity-0 transition-opacity duration-200">
          <span className="block origin-bottom-left -translate-y-full scale-[0.5] md:scale-[0.8]">
            <Pen />
          </span>
        </span>
      )}
    </span>
  )
}

/* ------------------------------------------------------------------ click to slap a sticker */

type Slap = { id: number; x: number; y: number; r: number; shape: Shape; color: string; text?: string; size: number }
const SLAPS: Omit<Slap, "id" | "x" | "y" | "r">[] = [
  { shape: "star", color: "#F5CF57", size: 58 },
  { shape: "blob", color: "#E8452C", size: 54 },
  { shape: "dot", color: "#11392C", size: 44 },
  { shape: "chip", color: "#F5CF57", text: "Hire me", size: 0 },
  { shape: "chip", color: "#E8452C", text: "Shipped", size: 0 },
  { shape: "chip", color: "#F3EEE4", text: "LGTM", size: 0 },
  { shape: "star", color: "#E8452C", size: 48 },
]

/** Click empty space and a small sticker slaps down with a bounce, then fades after ~2s. Five at most at once. */
export function SlapStickers() {
  const reduce = useReduce()
  const [items, setItems] = useState<Slap[]>([])
  const n = useRef(0)
  useEffect(() => {
    const SKIP = "a,button,input,textarea,select,summary,label,canvas,.crt,.sticker,[role=button],[data-no-slap]"
    const on = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      if (!t || e.button !== 0 || t.closest(SKIP)) return
      if (window.getSelection()?.toString()) return
      const id = ++n.current
      const base = SLAPS[(id * 3 + Math.floor(Math.random() * SLAPS.length)) % SLAPS.length]
      const s: Slap = { ...base, id, x: e.clientX, y: e.clientY, r: Math.round(Math.random() * 40 - 20) }
      setItems((a) => [...a.slice(-4), s])
      window.setTimeout(() => setItems((a) => a.filter((q) => q.id !== id)), 2400)
    }
    window.addEventListener("click", on)
    return () => window.removeEventListener("click", on)
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      {items.map((s) => (
        <span key={s.id} className="absolute left-0 top-0" style={{ transform: `translate3d(${s.x}px, ${s.y}px, 0)` }}>
          <span className={reduce ? "slap-still block" : "slap block"} style={{ ["--r" as string]: `${s.r}deg`, marginLeft: -(s.size || 40), marginTop: -(s.size ? s.size / 2 : 16) }}>
            <ShapeEl shape={s.shape} color={s.color} size={s.size} text={s.text} />
          </span>
        </span>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ magnetic hover */

/** Buttons and nav links lean a few px toward the cursor and spring back. Uses the individual `translate` property, so it never fights other transforms. */
export function Magnetic() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    type S = { x: number; y: number; vx: number; vy: number; tx: number; ty: number }
    const st = new Map<HTMLElement, S>()
    let raf = 0
    const step = () => {
      raf = 0
      let busy = false
      st.forEach((s, el) => {
        s.vx = (s.vx + (s.tx - s.x) * 0.2) * 0.72
        s.vy = (s.vy + (s.ty - s.y) * 0.2) * 0.72
        s.x += s.vx
        s.y += s.vy
        const rest = s.tx === 0 && s.ty === 0 && Math.abs(s.x) < 0.05 && Math.abs(s.y) < 0.05 && Math.abs(s.vx) < 0.05 && Math.abs(s.vy) < 0.05
        if (rest) {
          el.style.removeProperty("translate")
          st.delete(el)
        } else {
          el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`
          busy = true
        }
      })
      if (busy) raf = requestAnimationFrame(step)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }
    let cur: HTMLElement | null = null
    const release = () => {
      if (cur) {
        const s = st.get(cur)
        if (s) {
          s.tx = 0
          s.ty = 0
          kick()
        }
      }
      cur = null
    }
    const on = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.("a,button") as HTMLElement | null
      if (el !== cur) release()
      if (!el) return
      const r = el.getBoundingClientRect()
      if (r.width > 280 || r.height > 120) return // big cards keep their own hover
      cur = el
      const s = st.get(el) ?? { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }
      s.tx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * Math.min(7, r.width * 0.12)
      s.ty = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * Math.min(5, r.height * 0.14)
      st.set(el, s)
      kick()
    }
    window.addEventListener("pointermove", on, { passive: true })
    document.addEventListener("pointerleave", release)
    return () => {
      window.removeEventListener("pointermove", on)
      document.removeEventListener("pointerleave", release)
      cancelAnimationFrame(raf)
      st.forEach((_, el) => el.style.removeProperty("translate"))
    }
  }, [])
  return null
}
