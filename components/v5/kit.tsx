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
  motion,
  useAnimationFrame,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
  type MotionValue,
} from "framer-motion"

export const EASE = [0.76, 0, 0.24, 1] as const
export const EASE_OUT = [0.16, 1, 0.3, 1] as const

export type Mode = "recruiter" | "engineer"
type Ctx = { mode: Mode; setMode: (m: Mode) => void; ready: boolean; setReady: (b: boolean) => void; kin: MotionValue<number> | null }
const C = createContext<Ctx>({ mode: "recruiter", setMode: () => {}, ready: false, setReady: () => {}, kin: null })

export function ViewProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("recruiter")
  const [ready, setReady] = useState(false)
  const reduce = useReducedMotion()
  // Kinetic driver: scroll speed (0..1), sprung so it overshoots a little and settles back to 0 at rest.
  const { scrollY } = useScroll()
  const speed = useTransform(useVelocity(scrollY), (v) => Math.min(1, Math.abs(v) / 2600))
  const kin = useSpring(speed, { stiffness: 140, damping: 15, mass: 0.6 })
  useEffect(() => setReady(true), [])
  const value = useMemo(() => ({ mode, setMode, ready, setReady, kin: reduce ? null : kin }), [mode, ready, reduce, kin])
  return <C.Provider value={value}>{children}</C.Provider>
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
      data-cursor="Open"
      className={`roll-host inline-block ${className}`}
    >
      <Roll>{children}</Roll>
    </a>
  )
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[color:var(--lab)] ${className}`}>{children}</p>
}

/** Magnetic wrapper: children follow the pointer within the element */
export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 14, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 200, damping: 14, mass: 0.5 })
  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** Count up numeric prefix of a string when scrolled into view ("72.6→23.5s", "27,375 t", "0.781") */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const reduce = useReducedMotion()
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

/** Line-mask reveal */
export function MaskLines({
  lines,
  className,
  as: Tag = "h2",
  delay = 0,
  immediate = false,
}: {
  lines: ReactNode[]
  className?: string
  as?: "h1" | "h2" | "h3" | "p"
  delay?: number
  immediate?: boolean
}) {
  const reduce = useReducedMotion()
  const { ready } = useView()
  const anim = (i: number) => ({
    initial: reduce ? false : ({ y: "112%" } as const),
    ...(immediate
      ? { animate: ready || reduce ? { y: 0 } : undefined }
      : { whileInView: { y: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" } }),
    transition: { duration: 1.1, delay: delay + i * 0.1, ease: EASE_OUT },
  })
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
          <motion.span className="block" {...anim(i)}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Horizontal marquee whose speed reacts to scroll velocity and flips with direction */
export function VelocityMarquee({
  children,
  base = -1.2,
  className = "",
  gap = "0",
}: {
  children: ReactNode
  base?: number
  className?: string
  gap?: string
}) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const vel = useVelocity(scrollY)
  const smooth = useSpring(vel, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false })
  const x = useMotionValue(0)
  const dir = useRef(1)
  const xp = useTransform(x, (v) => `${wrap(-25, 0, v)}%`)
  useAnimationFrame((_, delta) => {
    if (reduce) return
    let move = dir.current * base * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * f
    x.set(x.get() + move)
  })
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="flex w-max" style={{ x: xp, gap }}>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex shrink-0 items-center" style={{ gap }} aria-hidden={k > 0}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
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
      className={`relative inline-flex h-11 items-stretch rounded-full border-2 p-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] sm:text-[11px] ${edge} ${className}`}
    >
      {(["recruiter", "engineer"] as const).map((m) => (
        <button
          key={m}
          type="button"
          aria-pressed={mode === m}
          onClick={() => setMode(m)}
          className="relative min-w-[44px] rounded-full px-2.5 sm:px-3.5"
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
    probe.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;font-size:100px"
    document.body.appendChild(probe)
  }
  probe.style.fontVariationSettings = `"wdth" ${wdth}`
  probe.textContent = text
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
}: {
  lines: string[]
  className?: string
  as?: "h1" | "h2" | "h3"
  max?: string
  ariaLabel?: string
}) {
  const reduce = useReducedMotion()
  const { kin } = useView()
  const ref = useRef<HTMLElement>(null)
  const shown = useInView(ref, { once: true, margin: "0px 0px -6% 0px" })
  const hover = useMotionValue(0)
  const hs = useSpring(hover, { stiffness: 220, damping: 22 })
  const zero = useMotionValue(0)
  const w = useTransform([kin ?? zero, hs], ([k, h]: number[]) => MIN_W + (MAX_W - MIN_W) * Math.min(1, k + h * 0.8))
  const fvs = useMotionTemplate`"wdth" ${w}`

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fit = () => {
      el.style.removeProperty("--fs")
      const cap = parseFloat(getComputedStyle(el).fontSize)
      const widest = Math.max(...lines.map((l) => measureEm(l.toUpperCase(), MAX_W)))
      const cw = el.parentElement ? el.parentElement.clientWidth : el.clientWidth
      el.style.setProperty("--fs", `${Math.min(cap, (cw - 2) / widest)}px`)
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    if (el.parentElement) ro.observe(el.parentElement)
    return () => ro.disconnect()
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
        <span key={l} aria-hidden="true" className="block overflow-hidden whitespace-nowrap py-[0.03em] -my-[0.03em]">
          <motion.span
            className="block"
            style={reduce ? undefined : { fontVariationSettings: fvs }}
            initial={reduce ? false : { y: "108%" }}
            animate={shown ? { y: 0 } : undefined}
            transition={{ duration: 1, delay: i * 0.09, ease: EASE_OUT }}
          >
            {l}
          </motion.span>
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
}: {
  lines: string[]
  className?: string
  as?: "h1" | "h2"
  gutter?: number
  heightBudget?: (host: HTMLElement) => number
  lineGap?: number
  onFit?: (fontPx: number) => void
  wdthRange?: [number, number]
}) {
  const reduce = useReducedMotion()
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
      const lo = Math.max(...lines.map((l) => target / measureEm(l.toUpperCase(), wdthRange[1])))
      const hi = Math.min(...lines.map((l) => target / measureEm(l.toUpperCase(), wdthRange[0])))
      const want = heightBudget ? heightBudget(host) / (lines.length * lineGap) : hi
      const fs = Math.max(lo, Math.min(hi, want))
      const ws = lines.map((l) => {
        let a = wdthRange[0]
        let b = wdthRange[1]
        for (let i = 0; i < 10; i++) {
          const m = (a + b) / 2
          if (measureEm(l.toUpperCase(), m) * fs < target) a = m
          else b = m
        }
        return (a + b) / 2
      })
      setFit({ fs, w: ws })
      onFit?.(fs)
    }
    run()
    document.fonts?.ready.then(run)
    const ro = new ResizeObserver(run)
    ro.observe(host)
    return () => ro.disconnect()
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
        <span key={l} aria-hidden="true" className="block overflow-hidden py-[0.03em] -my-[0.03em]">
          <motion.span
            className="block"
            style={{ fontVariationSettings: `"wdth" ${fit ? fit.w[i].toFixed(1) : 100}` }}
            initial={reduce ? false : { y: "108%" }}
            animate={ready && fit ? { y: 0 } : undefined}
            transition={{ duration: 1.1, delay: 0.1 + i * 0.1, ease: EASE_OUT }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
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
