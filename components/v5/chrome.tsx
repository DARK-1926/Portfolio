"use client"

import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  cancelFrame,
  frame,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import Lenis from "lenis"
import { links, person } from "@/lib/content"
import { EASE, EASE_OUT, ModeToggle, Roll, SECTIONS, scrollToId, useCanHover, useView } from "./kit"

export function SmoothScroll() {
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 })
    window.__lenis = lenis
    const tick = (d: { timestamp: number }) => lenis.raf(d.timestamp)
    frame.update(tick, true)
    return () => {
      cancelFrame(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [reduce])
  return null
}

/** Intro: counter + name on dark, then the panel lifts away with a curved lower edge. */
export function Intro() {
  const reduce = useReducedMotion()
  const { setReady } = useView()
  const [phase, setPhase] = useState<"count" | "wipe" | "done">("count")
  const [n, setN] = useState(0)

  useEffect(() => {
    let skip = false
    try {
      skip = sessionStorage.getItem("intro") === "1"
      sessionStorage.setItem("intro", "1")
    } catch {}
    if (skip || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done")
      setReady(true)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const x = Math.min((t - t0) / 1500, 1)
      setN(Math.round((1 - Math.pow(1 - x, 3)) * 100))
      if (x < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setPhase("wipe"), 150)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (phase !== "wipe") return
    setReady(true)
    const t = setTimeout(() => setPhase("done"), 1200)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  if (reduce || phase === "done") return null
  const wipe = phase === "wipe"
  return (
    <motion.div
      className="intro fixed inset-x-0 top-0 z-[100] h-screen"
      initial={false}
      animate={{ y: wipe ? "-115%" : 0 }}
      transition={{ duration: 1.05, ease: EASE }}
      onClick={() => setPhase("wipe")}
      role="presentation"
      style={{ pointerEvents: wipe ? "none" : "auto" }}
    >
      <div className="ch-dark absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
        <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span>Portfolio {new Date().getFullYear()}</span>
          <span>{person.location}</span>
        </div>
        <div className="flex items-end justify-between">
          <div className="overflow-hidden pb-2">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.1 }}
              className="font-display text-[clamp(3.2rem,11vw,9rem)] leading-[0.9]"
            >
              {person.name}
            </motion.p>
          </div>
          <span className="font-display text-[clamp(3.2rem,11vw,9rem)] leading-[0.9] tabular-nums text-accent">
            {String(n).padStart(2, "0")}
          </span>
        </div>
      </div>
      {/* curved lower edge */}
      <svg
        aria-hidden="true"
        className="absolute left-0 top-full block h-[12vh] w-full"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <path d="M0 0 H100 V0 Q50 14 0 0 Z" fill="var(--dark-bg)" />
      </svg>
    </motion.div>
  )
}

export function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const sx = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#8ea2ff]"
      style={{ scaleX: sx }}
    />
  )
}

/** Custom cursor: small dot; grows with a label over [data-cursor] targets */
export function Cursor() {
  const fine = useCanHover()
  const reduce = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.35 })
  const [label, setLabel] = useState<string | null>(null)
  const [big, setBig] = useState(false)
  const [down, setDown] = useState(false)
  const [dot, setDot] = useState(false)

  useEffect(() => {
    if (!fine) return
    document.documentElement.classList.add("has-cursor")
    const mv = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement | null
      // [data-cursor-dot]: plain 8px dot, no blend, no label (image-preview rows)
      if (t?.closest?.("[data-cursor-dot]")) {
        setDot(true)
        setLabel(null)
        setBig(false)
        return
      }
      setDot(false)
      const host = t?.closest?.("[data-cursor]") as HTMLElement | null
      let l = host?.dataset.cursor ?? null
      // WebGL gallery sets a pointer cursor on hover
      if (!l && t) {
        const c = t.style?.cursor || document.body.style.cursor
        if (c === "pointer" && t.closest("[data-gallery]")) l = "View"
      }
      if (l === "hover") {
        setLabel(null)
        setBig(true)
      } else {
        setLabel(l)
        setBig(!!l)
      }
    }
    const dn = () => setDown(true)
    const up = () => setDown(false)
    window.addEventListener("pointermove", mv, { passive: true })
    window.addEventListener("pointerdown", dn)
    window.addEventListener("pointerup", up)
    return () => {
      document.documentElement.classList.remove("has-cursor")
      window.removeEventListener("pointermove", mv)
      window.removeEventListener("pointerdown", dn)
      window.removeEventListener("pointerup", up)
    }
  }, [fine, x, y])

  if (!fine || reduce) return null
  const size = dot ? 8 : label ? 84 : big ? 52 : 12
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[200] ${dot ? "" : "mix-blend-difference"}`}
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className={`grid place-items-center rounded-full ${dot ? "bg-[var(--accent)]" : "bg-white text-black"}`}
        style={{ x: "-50%", y: "-50%" }}
        animate={{ width: size, height: size, scale: down ? 0.85 : 1 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <span
          className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] transition-opacity duration-200"
          style={{ opacity: label ? 1 : 0 }}
        >
          {label}
        </span>
      </motion.div>
    </motion.div>
  )
}

/** Curved section transition: boundary starts bulged, flattens as you scroll through. */
export function Wipe({ from, to }: { from: "dark" | "paper"; to: "dark" | "paper" }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 55%"] })
  const p = useTransform(scrollYProgress, [0, 1], [0, 1])
  const edge = useTransform(p, (v) => (reduce ? 30 : 100 * (1 - v)))
  const ctrl = useTransform(p, (v) => (reduce ? -30 : -100 * (1 - v)))
  const d = useMotionTemplate`M0 100 L0 ${edge} Q50 ${ctrl} 100 ${edge} L100 100 Z`
  const col = (c: string) => (c === "dark" ? "var(--dark-bg)" : "var(--paper-bg)")
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative -mb-px h-[clamp(56px,11vw,176px)]"
      style={{ background: col(from) }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.path d={d} style={{ fill: col(to) }} />
      </svg>
    </div>
  )
}

const HUD_SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "also", label: "Experiments" },
  { id: "recognition", label: "Proof" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
]

/** One HUD: section in view, scroll percentage, Dharwad local time. */
function Hud() {
  const [sec, setSec] = useState(0)
  const [pct, setPct] = useState(0)
  const [time, setTime] = useState("")
  useEffect(() => {
    const on = () => {
      let cur = 0
      HUD_SECTIONS.forEach((s, k) => {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) cur = k
      })
      setSec(cur)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setPct(max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0)
    }
    const clock = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date()),
      )
    on()
    clock()
    const t = setInterval(clock, 60000)
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      clearInterval(t)
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
    }
  }, [])
  return (
    <p
      aria-hidden="true"
      className="mx-auto h-5 max-w-[1800px] whitespace-nowrap px-5 font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-muted sm:pointer-events-none sm:absolute sm:right-8 sm:top-full sm:mx-0 sm:mt-2 sm:h-auto sm:px-0 sm:text-[11px] lg:right-12"
      suppressHydrationWarning
    >
      {String(sec + 1).padStart(2, "0")} / {HUD_SECTIONS[sec].label} · {pct}% · Dharwad {time || "--:--"} IST
    </p>
  )
}

export function TopBar() {
  const { ready } = useView()
  const [tone, setTone] = useState<"dark" | "paper">("dark")
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }
  useEffect(() => {
    const on = () => {
      const probe = 36
      let t: "dark" | "paper" = "dark"
      document.querySelectorAll<HTMLElement>("[data-tone]").forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= probe && r.bottom > probe) t = el.dataset.tone as "dark" | "paper"
      })
      setTone(t)
      let cur = 0
      SECTIONS.forEach((s, k) => {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) cur = k
      })
      setActive(cur)
    }
    on()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
    }
  }, [])
  const nav = SECTIONS.slice(1)
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : undefined}
      transition={{ duration: 1, ease: EASE_OUT, delay: 0.5 }}
      className={`tone-${tone} fixed inset-x-0 top-0 z-50 bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] backdrop-blur-md transition-colors duration-500`}
    >
      <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          onClick={go("top")}
          data-cursor="hover"
          className="roll-host inline-block font-display text-[22px] leading-none"
          aria-label={`${person.name}, back to top`}
        >
          <Roll>{person.name}</Roll>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-8 lg:flex">
          {nav.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={go(s.id)}
              data-cursor="hover"
              className="roll-host flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]"
            >
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[var(--accent)] transition-opacity duration-300"
                style={{ opacity: active === i + 1 ? 1 : 0 }}
              />
              <Roll>{s.label}</Roll>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Open"
            className="roll-host hidden font-mono text-[11px] uppercase tracking-[0.16em] sm:inline-block"
          >
            <Roll>Resume ↗</Roll>
          </a>
          <ModeToggle className="scale-[0.92] sm:scale-100" />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="relative grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] lg:hidden"
          >
            <span className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
            <span className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
          </button>
        </div>
      </div>
      <Hud />
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Sections menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="ch-dark absolute inset-x-0 top-full px-5 pb-6 text-[#f1eee8] lg:hidden"
          >
            {nav.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={go(s.id)}
                className="block border-b border-[var(--line)] py-4 font-display text-4xl"
              >
                {s.label}
              </a>
            ))}
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-[var(--line)] py-4 font-display text-4xl sm:hidden"
            >
              Resume (PDF) ↗
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
