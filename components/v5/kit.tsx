"use client"

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import {
  animate,
  MotionConfig,
  useAnimationFrame,
  motion,
  useInView,
  motionValue,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion"

export const EASE = [0.76, 0, 0.24, 1] as const
export const EASE_OUT = [0.16, 1, 0.3, 1] as const

/** Reduced-motion preference, read after mount so server and first client render agree (no hydration mismatch). */
export function useReduce() {
  const r = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && !!r
}

/** Shared pointer position, -1..1 on both axes. Floating layers read it for cursor parallax. */
export const ptr = { x: motionValue(0), y: motionValue(0) }

/** Phones and touch-first devices: decorative motion (kinetic width, drift, bobbing) is switched off, the look stays the same at rest. */
export function usePhone() {
  const [v, setV] = useState(false)
  useEffect(() => {
    const m = window.matchMedia("(max-width: 767px), (pointer: coarse)")
    setV(m.matches)
    const f = () => setV(m.matches)
    m.addEventListener("change", f)
    return () => m.removeEventListener("change", f)
  }, [])
  return v
}

/** True while the element intersects the viewport (continuous, unlike once-only useInView). Read through a ref so no re-render. */
export function useLive(ref: React.RefObject<Element | null>) {
  const live = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") {
      live.current = true
      return
    }
    const io = new IntersectionObserver(([e]) => (live.current = e.isIntersecting), { rootMargin: "80px 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return live
}

/** Shared sprung pointer: one pair of springs for every floating sticker instead of two each. */
export const sptr = { x: motionValue(0), y: motionValue(0) }

export type Mode = "recruiter" | "engineer"
type Ctx = { mode: Mode; setMode: (m: Mode) => void; ready: boolean; setReady: (b: boolean) => void; kin: MotionValue<number> | null }
const C = createContext<Ctx>({ mode: "recruiter", setMode: () => {}, ready: false, setReady: () => {}, kin: null })

export function ViewProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("recruiter")
  const [ready, setReady] = useState(false)
  const reduce = useReduce()
  // Kinetic driver: scroll speed (0..1) read every frame (framer's useVelocity stops updating at rest),
  // then sprung so it overshoots a little and settles back to 0.
  const speed = useMotionValue(0)
  const prevY = useRef(0)
  useAnimationFrame((_, delta) => {
    const y = window.scrollY
    const v = (Math.abs(y - prevY.current) / Math.max(delta, 1)) * 1000
    prevY.current = y
    speed.set(Math.min(1, v / 2600))
  })
  useEffect(() => {
    const on = (e: PointerEvent) => {
      ptr.x.set((e.clientX / window.innerWidth - 0.5) * 2)
      ptr.y.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener("pointermove", on, { passive: true })
    return () => window.removeEventListener("pointermove", on)
  }, [])
  const kin = useSpring(speed, { stiffness: 140, damping: 15, mass: 0.6 })
  const spx = useSpring(ptr.x, { stiffness: 60, damping: 18 })
  const spy = useSpring(ptr.y, { stiffness: 60, damping: 18 })
  useEffect(() => {
    const a = spx.on("change", (v) => sptr.x.set(v))
    const b = spy.on("change", (v) => sptr.y.set(v))
    return () => {
      a()
      b()
    }
  }, [spx, spy])
  const value = useMemo(() => ({ mode, setMode, ready, setReady, kin: reduce ? null : kin }), [mode, ready, reduce, kin])
  return (
    <MotionConfig reducedMotion="user">
      <C.Provider value={value}>{children}</C.Provider>
    </MotionConfig>
  )
}
export const useView = () => useContext(C)

declare global {
  interface Window {
    __lenis?: {
      scrollTo: (t: HTMLElement | number, o?: { offset?: number; duration?: number }) => void
      stop: () => void
      start: () => void
    }
  }
}

export const SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "also", label: "Also built" },
  { id: "recognition", label: "Recognition" },
  { id: "contact", label: "Contact" },
]

/** The film: eight scenes, in page order. */
export const SCENES = [
  { id: "top", name: "Opening" },
  { id: "intro", name: "About" },
  { id: "work", name: "Selected work" },
  { id: "experience", name: "Experience" },
  { id: "also", name: "Experiments" },
  { id: "recognition", name: "Proof" },
  { id: "stack", name: "Stack" },
  { id: "contact", name: "End credits" },
]

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(id === "top" ? 0 : el, { offset: 0 })
  else el.scrollIntoView({ behavior: "auto", block: "start" })
}

/** Two stacked copies of the text; the link/button parent must carry .roll-host */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll" aria-label={children}>
      <span aria-hidden="true">{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

export function RollLink({
  href,
  children,
  className = "",
  external = true,
}: {
  href: string
  children: string
  className?: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`roll-host inline-block ${className}`}
    >
      <Roll>{children}</Roll>
    </a>
  )
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[color:var(--lab)] ${className}`}>{children}</p>
}

/** Count up numeric prefix of a string when scrolled into view ("72.6→23.5s", "27,375 t", "0.781") */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const reduce = useReduce()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const m = value.match(/^(\d[\d,]*\.?\d*)(.*)$/)
  const [shown, setShown] = useState(m && !reduce ? "0" : m ? m[1] : "")
  useEffect(() => {
    if (!m || !inView || reduce) return
    const raw = m[1]
    const target = parseFloat(raw.replace(/,/g, ""))
    const dec = raw.includes(".") ? raw.split(".")[1].length : 0
    const comma = raw.includes(",")
    const c = animate(0, target, {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: (v) => {
        const t = v.toFixed(dec)
        setShown(comma ? Number(t).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : t)
      },
      onComplete: () => setShown(raw),
    })
    return () => c.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value])
  if (!m) return <span className={className}>{value}</span>
  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {shown}
      {m[2]}
    </span>
  )
}

export function ModeToggle({ className = "", fixed = false }: { className?: string; fixed?: boolean }) {
  const { mode, setMode } = useView()
  // fixed: always ink-on-cream (inside the case study panel); otherwise follows the page colour
  const edge = fixed ? "border-[#121212]" : "border-[color:var(--lab)]"
  return (
    <div
      role="group"
      aria-label="Audience view"
      className={`relative inline-flex h-11 items-stretch rounded-full border-2 p-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] sm:text-[11px] sm:tracking-[0.1em] ${edge} ${className}`}
    >
      {(["recruiter", "engineer"] as const).map((m) => (
        <button
          key={m}
          type="button"
          aria-pressed={mode === m}
          onClick={() => setMode(m)}
          className="relative min-w-[40px] rounded-full px-2 sm:min-w-[44px] sm:px-3.5"
        >
          {mode === m && (
            <motion.span
              layoutId={`mode-pill-${fixed ? "f" : "t"}`}
              className={`absolute inset-0 rounded-full ${fixed ? "bg-[#121212]" : "bg-[color:var(--lab)]"}`}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            />
          )}
          <span className={`relative transition-colors duration-200 ${mode === m ? (fixed ? "text-[#f3eee4]" : "text-[color:var(--bg)]") : ""}`}>
            {m === "recruiter" ? "Recruiter" : "Engineer"}
          </span>
        </button>
      ))}
    </div>
  )
}

/* ---------- kinetic display type ---------- */

const MIN_W = 62
const MAX_W = 110

let probe: HTMLSpanElement | null = null
/** Width in em of an uppercase Archivo 900 string at a given wdth (measured in the DOM, so it is exact). */
export function measureEm(text: string, wdth: number) {
  if (typeof document === "undefined") return 0
  if (!probe) {
    probe = document.createElement("span")
    probe.setAttribute("aria-hidden", "true")
    probe.className = "disp-fit"
    probe.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;font-size:100px;transition:none"
    document.body.appendChild(probe)
  }
  probe.style.fontVariationSettings = `"wdth" ${wdth}`
  probe.innerHTML = Array.from(text)
    .map((c) => `<span style="display:inline-block">${c === " " ? "&nbsp;" : c}</span>`)
    .join("")
  return probe.getBoundingClientRect().width / 100
}

/** Find the wdth (62..125) at which `text` at `fontPx` spans `target` px. */
export function solveWdth(text: string, fontPx: number, target: number) {
  let lo = 62
  let hi = 125
  for (let i = 0; i < 9; i++) {
    const mid = (lo + hi) / 2
    if (measureEm(text, mid) * fontPx < target) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/**
 * Kinetic heading. Rests at wdth 62 (compressed), stretches toward 110 with scroll speed,
 * and widens on hover. Lines never wrap and the size is capped so the widest line still fits at wdth 110,
 * so the layout never jumps while the width animates.
 */
export function Display({
  lines,
  className = "",
  as: Tag = "h2",
  max = "clamp(3.6rem, 12.5vw, 12rem)",
  ariaLabel,
  fill,
}: {
  lines: string[]
  className?: string
  as?: "h1" | "h2" | "h3"
  max?: string
  ariaLabel?: string
  /** project screenshot that fills the letters on hover (background-clip: text) */
  fill?: string
}) {
  const reduce = useReduce()
  const phone = usePhone()
  const reduce0 = reduce
  const { kin } = useView()
  const ref = useRef<HTMLElement>(null)
  const shown = useInView(ref, { once: true, margin: "0px 0px -6% 0px" })
  const hover = useMotionValue(0)
  const hs = useSpring(hover, { stiffness: 220, damping: 22 })
  const { scrollYProgress: dp } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const amp = phone ? 1.75 : 3.5 // parallax drift at half amplitude on phones
  const drift0 = useTransform(dp, [0, 1], [`${-amp}%`, `${amp}%`])
  const drift1 = useTransform(dp, [0, 1], [`${amp}%`, `${-amp}%`])
  const stretch = useRef(1.5)
  const zero = useMotionValue(0)
  const live = useLive(ref)
  // only the headings on screen re-flow their width; quantised to 0.5 so idle frames write nothing
  const w = useTransform([kin ?? zero, hs], ([k, h]: number[]) =>
    live.current ? Math.round((MIN_W + (MAX_W - MIN_W) * Math.min(1, k + h * 0.8)) * 2) / 2 : MIN_W,
  )
  // phones: the same stretch as a transform (scaleX) instead of font-variation, so nothing reflows
  const sx = useTransform([kin ?? zero, hs], ([k]: number[]) => (live.current ? Math.round((1 + (stretch.current - 1) * Math.min(1, k)) * 100) / 100 : 1))
  const fvs = useMotionTemplate`"wdth" ${w}`

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fit = () => {
      el.style.removeProperty("--fs")
      const cap = parseFloat(getComputedStyle(el).fontSize)
      const widest = Math.max(...lines.map((l) => measureEm(l.toUpperCase(), MAX_W)))
      const cw = el.parentElement ? el.parentElement.clientWidth : el.clientWidth
      const wl = lines.reduce((a, b) => (b.length > a.length ? b : a), "").toUpperCase()
      stretch.current = measureEm(wl, MAX_W) / measureEm(wl, MIN_W)
      el.style.setProperty("--fs", `${Math.min(cap, (cw - 2) / widest / 1.015)}px`)
    }
    fit()
    document.fonts?.ready.then(fit)
    document.fonts?.addEventListener?.("loadingdone", fit)
    const ro = new ResizeObserver(fit)
    if (el.parentElement) ro.observe(el.parentElement)
    return () => {
      ro.disconnect()
      document.fonts?.removeEventListener?.("loadingdone", fit)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines.join("|")])

  return (
    <Tag
      ref={ref as never}
      aria-label={ariaLabel ?? lines.join(" ")}
      className={`disp ${className}`}
      style={{ fontSize: `var(--fs, ${max})` }}
      onPointerEnter={(e) => e.pointerType === "mouse" && hover.set(1)}
      onPointerLeave={() => hover.set(0)}
    >
      {lines.map((l, i) => (
        <span key={l} aria-hidden="true" className="relative block overflow-hidden whitespace-nowrap py-[0.03em] -my-[0.03em]">
          <motion.span className="block" style={reduce ? { x: 0, scaleX: 1 } : phone ? { scaleX: sx, transformOrigin: "0% 50%", x: i % 2 ? drift1 : drift0 } : { fontVariationSettings: fvs, x: i % 2 ? drift1 : drift0 }}>
            <Letters text={l} shown={shown || reduce0} base={i * 0.1} />
          </motion.span>
          {fill && !reduce && !phone && (
            <motion.span
              className="pointer-events-none absolute inset-0 block bg-cover bg-no-repeat text-transparent opacity-0 transition-opacity duration-700 [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent] [.disp:hover_&]:opacity-100"
              style={{ fontVariationSettings: fvs, backgroundImage: `url(${fill})`, backgroundPosition: `50% ${20 + i * 40}%` }}
            >
              {l}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  )
}

/** Lines of display type, each fitted edge to edge with its own wdth at one shared font size. */
export function FitLines({
  lines,
  className = "",
  as: Tag = "h2",
  gutter = 0,
  heightBudget,
  lineGap = 0.84,
  onFit,
  wdthRange = [62, 125],
  lineX,
}: {
  lines: string[]
  className?: string
  as?: "h1" | "h2"
  gutter?: number
  heightBudget?: (host: HTMLElement) => number
  lineGap?: number
  onFit?: (fontPx: number) => void
  wdthRange?: [number, number]
  /** optional per-line horizontal motion (scroll-driven) */
  lineX?: MotionValue<string>[]
}) {
  const { ready } = useView()
  const ref = useRef<HTMLElement>(null)
  const [fit, setFit] = useState<{ fs: number; w: number[] } | null>(null)
  useEffect(() => {
    const el = ref.current
    const host = el?.parentElement
    if (!el || !host) return
    const run = () => {
      const target = host.clientWidth - gutter * 2
      if (target <= 0) return
      // size bounds so every line can reach `target` inside the allowed wdth range
      const lo = Math.max(...lines.map((l) => (target / 1.012) / measureEm(l.toUpperCase(), wdthRange[1])))
      const hi = Math.min(...lines.map((l) => (target / 1.012) / measureEm(l.toUpperCase(), wdthRange[0])))
      const want = heightBudget ? heightBudget(host) / (lines.length * lineGap) : hi
      const fs = Math.max(lo, Math.min(hi, want))
      const ws = lines.map((l) => {
        let a = wdthRange[0]
        let b = wdthRange[1]
        for (let i = 0; i < 10; i++) {
          const m = (a + b) / 2
          if (measureEm(l.toUpperCase(), m) * fs < target / 1.004) a = m
          else b = m
        }
        return (a + b) / 2
      })
      setFit({ fs, w: ws })
      onFit?.(fs)
    }
    run()
    document.fonts?.ready.then(run)
    document.fonts?.addEventListener?.("loadingdone", run)
    const ro = new ResizeObserver(run)
    ro.observe(host)
    return () => {
      ro.disconnect()
      document.fonts?.removeEventListener?.("loadingdone", run)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines.join("|"), gutter])
  return (
    <Tag
      ref={ref as never}
      aria-label={lines.join(" ")}
      className={`disp-fit ${className}`}
      style={{ fontSize: fit ? fit.fs : "clamp(4rem,22vw,20rem)", lineHeight: lineGap, visibility: fit ? "visible" : "hidden" }}
    >
      {lines.map((l, i) => (
        <motion.span key={l} aria-hidden="true" className="block overflow-hidden py-[0.03em] -my-[0.03em]" style={{ x: lineX?.[i] }}>
          <span className="block" style={{ fontVariationSettings: `"wdth" ${fit?.w[i] != null ? fit.w[i].toFixed(1) : 100}` }}>
            <Letters text={l} shown={!!(ready && fit)} base={0.1 + i * 0.18} step={0.07} from="-115%" dur={1.3} />
          </span>
        </motion.span>
      ))}
    </Tag>
  )
}

/** Letters of a line as inline-blocks that rise from a baseline mask (soft, staggered). */
function Letters({ text, shown, base = 0, step = 0.022, from = "112%", dur = 1.15 }: { text: string; shown: boolean; base?: number; step?: number; from?: string; dur?: number }) {
  return (
    <>
      {Array.from(text).map((c, k) => (
        <motion.span
          key={k}
          className="inline-block"
          initial={{ y: from }}
          animate={shown ? { y: 0 } : undefined}
          transition={{ duration: dur, delay: base + k * step, ease: EASE_OUT }}
        >
          {c === " " ? "\u00a0" : c}
        </motion.span>
      ))}
    </>
  )
}

/** Fixed, hydration-safe tilt per index (no Math.random in render) */
export const TILT = [-3, 2, -1.5, 3, -2, 1.5, -3.5, 2.5, -1, 3.5]
export const tilt = (i: number, k = 1) => TILT[i % TILT.length] * k

export function useCanHover() {
  const [v, setV] = useState(false)
  useEffect(() => {
    const m = window.matchMedia("(hover: hover) and (pointer: fine)")
    setV(m.matches)
    const f = () => setV(m.matches)
    m.addEventListener("change", f)
    return () => m.removeEventListener("change", f)
  }, [])
  return v
}

export function useMedia(q: string) {
  const [v, setV] = useState(false)
  useEffect(() => {
    const m = window.matchMedia(q)
    setV(m.matches)
    const f = () => setV(m.matches)
    m.addEventListener("change", f)
    return () => m.removeEventListener("change", f)
  }, [q])
  return v
}

/** Slot-machine number: every digit is a column that rolls and settles on its value; other characters stay put. */
export function SlotNumber({ value, className = "" }: { value: string; className?: string }) {
  const reduce = useReduce()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" })
  const go = inView || reduce
  let col = 0
  return (
    <span ref={ref} role="text" aria-label={value} className={`inline-flex ${className}`}>
      {Array.from(value).map((c, k) => {
        const d = /\d/.test(c) ? Number(c) : -1
        const idx = d >= 0 ? col++ : 0
        return (
          <span key={k} aria-hidden="true" className="relative inline-block h-[0.9em] overflow-hidden leading-[0.9]">
            <span className="invisible block">{c}</span>
            {d >= 0 ? (
              <motion.span
                className="absolute left-0 top-0 block w-full text-center"
                initial={{ y: "0%" }}
                animate={go ? { y: `${(-(20 + d) / 30) * 100}%` } : undefined}
                transition={{ duration: reduce ? 0 : 1.9 + idx * 0.25, ease: EASE_OUT }}
              >
                {Array.from({ length: 30 }, (_, n) => (
                  <span key={n} className="block h-[0.9em]">
                    {n % 10}
                  </span>
                ))}
              </motion.span>
            ) : (
              <span className="absolute left-0 top-0">{c}</span>
            )}
          </span>
        )
      })}
    </span>
  )
}

/* ------------------------------------------------------------------ floating sticker layers */

export type Shape = "star" | "blob" | "ring" | "dot" | "chip" | "squig"

export function ShapeEl({ shape, color, size, text }: { shape: Shape; color: string; size: number; text?: string }) {
  const sh = "drop-shadow(0 8px 10px rgb(0 0 0 / 0.28))"
  if (shape === "chip")
    return (
      <span
        className="sticker block whitespace-nowrap rounded-full px-4 py-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em]"
        style={{ background: color, color: color === "#121212" || color === "#11392C" ? "#f3eee4" : "#121212" }}
      >
        {text}
      </span>
    )
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: sh }} aria-hidden="true">
      {shape === "star" && (
        <path d="M50 3 L61 36 L97 38 L68 59 L79 94 L50 73 L21 94 L32 59 L3 38 L39 36 Z" fill={color} stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
      )}
      {shape === "blob" && (
        <path d="M50 6c20-2 42 12 44 34 2 24-14 52-42 54C26 96 6 76 6 52 6 28 28 8 50 6Z" fill={color} stroke="#fff" strokeWidth="5" />
      )}
      {shape === "ring" && <circle cx="50" cy="50" r="38" fill="none" stroke={color} strokeWidth="16" />}
      {shape === "dot" && <circle cx="50" cy="50" r="42" fill={color} stroke="#fff" strokeWidth="5" />}
      {shape === "squig" && (
        <path d="M6 60 Q20 20 34 55 T62 50 T94 40" fill="none" stroke={color} strokeWidth="13" strokeLinecap="round" />
      )}
    </svg>
  )
}

/** A decorative sticker that bobs, drifts against the cursor and slides at its own speed as the scene scrolls. */
export function Float({
  shape,
  color,
  size = 72,
  text,
  className = "",
  depth = 1,
  rise = 70,
  rot = 0,
  delay = 0,
  front = false,
}: {
  shape: Shape
  color: string
  size?: number
  text?: string
  className?: string
  depth?: number
  rise?: number
  rot?: number
  delay?: number
  front?: boolean
}) {
  const reduce0 = useReduce()
  const phone = usePhone()
  const reduce = reduce0
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const k = phone ? 0.5 : 1 // reduced parallax amplitude on phones
  const sy = useTransform(scrollYProgress, [0, 1], [rise * k, -rise * k])
  const sr = useTransform(scrollYProgress, [0, 1], [rot - 12 * k, rot + 12 * k])
  const live = useLive(ref)
  const last = useRef({ x: 0, y: 0 })
  // follow the cursor only while on screen: offscreen stickers write no styles
  const px = useTransform(sptr.x, (v) => (live.current ? (last.current.x = v * 18 * depth) : last.current.x))
  const py = useTransform(sptr.y, (v) => (live.current ? (last.current.y = v * 14 * depth) : last.current.y))
  const vis = useInView(ref, { margin: "100px 0px" })
  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute ${front ? "z-30" : "z-0"} ${className}`}
      style={reduce ? { rotate: rot, x: 0, y: 0 } : phone ? { x: 0, y: 0 } : { x: px, y: py }}
    >
      <motion.div style={reduce ? { y: 0, rotate: 0 } : { y: sy, rotate: sr }}>
        <motion.div
          initial={reduce0 ? false : { scale: 0.3, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay }}
        >
          {phone && !reduce ? (
            // phones: the gentle bob is a CSS animation (compositor), paused while offscreen
            <div
              className="float-bob"
              style={{ ["--bob" as string]: `${-9 * depth - 4}px`, animationDuration: `${4.5 + depth * 1.3}s`, animationDelay: `${delay * 2}s`, animationPlayState: vis ? "running" : "paused" }}
            >
              <ShapeEl shape={shape} color={color} size={size} text={text} />
            </div>
          ) : (
            <motion.div
              animate={reduce || !vis ? undefined : { y: [0, -9 * depth - 4, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 4.5 + depth * 1.3, repeat: Infinity, ease: "easeInOut", delay: delay * 2 }}
            >
              <ShapeEl shape={shape} color={color} size={size} text={text} />
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/**
 * Pre-decodes images before their section arrives: lazy images inside a 1500px margin are switched to eager
 * and decode()d off the critical path, so the first paint of a section never waits on image decode.
 */
export function Predecode() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const seen = new WeakSet<Element>()
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return
          const img = e.target as HTMLImageElement
          io.unobserve(img)
          img.loading = "eager"
          img.decoding = "async"
          img.decode?.().catch(() => {})
        }),
      { rootMargin: "1500px 0px" },
    )
    const scan = () =>
      document.querySelectorAll("main img").forEach((im) => {
        if (!seen.has(im)) {
          seen.add(im)
          io.observe(im)
        }
      })
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
  return null
}
