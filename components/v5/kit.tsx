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
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion"

export const EASE = [0.76, 0, 0.24, 1] as const
export const EASE_OUT = [0.16, 1, 0.3, 1] as const

export type Mode = "recruiter" | "engineer"
type Ctx = { mode: Mode; setMode: (m: Mode) => void; ready: boolean; setReady: (b: boolean) => void }
const C = createContext<Ctx>({ mode: "recruiter", setMode: () => {}, ready: false, setReady: () => {} })

export function ViewProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("recruiter")
  const [ready, setReady] = useState(false)
  const value = useMemo(() => ({ mode, setMode, ready, setReady }), [mode, ready])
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
  return <p className={`font-mono text-[11px] uppercase tracking-[0.18em] text-muted ${className}`}>{children}</p>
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

export function ModeToggle({ className = "" }: { className?: string }) {
  const { mode, setMode } = useView()
  return (
    <div
      role="group"
      aria-label="Audience view"
      className={`relative inline-flex rounded-full border border-[var(--line)] p-0.5 font-mono text-[11px] uppercase tracking-[0.14em] ${className}`}
    >
      {(["recruiter", "engineer"] as const).map((m) => (
        <button
          key={m}
          type="button"
          data-cursor="hover"
          aria-pressed={mode === m}
          onClick={() => setMode(m)}
          className="relative rounded-full px-3 py-1.5 transition-colors duration-300"
        >
          {mode === m && (
            <motion.span
              layoutId={`mode-pill-${className}`}
              className="absolute inset-0 rounded-full bg-[var(--ink)]"
              transition={{ duration: 0.5, ease: EASE_OUT }}
            />
          )}
          <span className={`relative transition-colors duration-300 ${mode === m ? "text-[var(--bg)]" : "opacity-70"}`}>
            {m === "recruiter" ? "Recruiter" : "Engineer"}
          </span>
        </button>
      ))}
    </div>
  )
}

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
