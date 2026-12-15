"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { links } from "@/lib/content"
import { EASE_OUT, SCENES, scrollToId, useMedia, useReduce, useView } from "./kit"

const pad = (n: number, l = 2) => String(n).padStart(l, "0")
const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t))
  return c * c * (3 - 2 * c)
}
const lumOf = (h: string) => {
  const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]
}

/* ------------------------------------------------------------------ opening title sequence */

/** Letterbox closes, mono counter ticks SCENE 00 -> 01, bars part to reveal the hero. Once per session. */
export function Intro() {
  const { setReady } = useView()
  const reduce = useReduce()
  const phone = useMedia("(max-width: 767px)")
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0) // 0 closed, 1 letterbox, 2 open, 3 gone
  const [tick, setTick] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    // wait one commit so `phone` and `reduce` are real values
    const t0 = setTimeout(() => {
      started.current = true
      let seen = false
      try {
        seen = sessionStorage.getItem("v8-intro") === "1"
      } catch {}
      const quick = reduce || seen || window.scrollY > 40
      if (quick) {
        setPhase(3)
        setReady(true)
        return
      }
      try {
        sessionStorage.setItem("v8-intro", "1")
      } catch {}
      const k = phone ? 0.68 : 1
      const at = [0.9, 1.5, 2.0].map((x) => x * k * 1000)
      const ids = [
        setTimeout(() => {
          setPhase(1)
          setReady(true)
        }, at[0]),
        setTimeout(() => setPhase(2), at[1]),
        setTimeout(() => setPhase(3), at[2] + 700),
      ]
      const c = setInterval(() => setTick((n) => n + 1), (at[0] / 14) | 0)
      setTimeout(() => clearInterval(c), at[0])
      return () => ids.forEach(clearTimeout)
    }, 30)
    return () => clearTimeout(t0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, phone])

  // hard failsafe: never leave the page covered or the hero unrevealed
  useEffect(() => {
    const f = setTimeout(() => {
      setPhase(3)
      setReady(true)
    }, 3600)
    return () => clearTimeout(f)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (phase === 3) return null
  const top = phase === 0 ? "0%" : phase === 1 ? "-38%" : "-100%"
  const bot = phase === 0 ? "0%" : phase === 1 ? "38%" : "100%"
  const dur = phase === 0 ? 0 : phone ? 0.7 : 1.1
  const frame = Math.min(14, tick)
  return (
    <div aria-hidden="true" className="film-intro pointer-events-none fixed inset-0 z-[100]">
      <noscript>
        <style>{`.film-intro{display:none}`}</style>
      </noscript>
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0e0e0e]"
        initial={false}
        animate={{ y: top }}
        transition={{ duration: dur, ease: EASE_OUT }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0e0e0e]"
        initial={false}
        animate={{ y: bot }}
        transition={{ duration: dur, ease: EASE_OUT }}
      />
      <motion.div
        className="absolute inset-0 grid place-items-center font-mono text-[11px] uppercase tracking-[0.3em] text-[#f3eee4]"
        animate={{ opacity: phase === 0 ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <p>
            Scene {frame < 8 ? "00" : "01"} <span className="mx-2 opacity-60">&rarr;</span> {frame < 8 ? "01" : "01"}
          </p>
          <div className="mx-auto mt-5 h-px w-40 overflow-hidden bg-[#f3eee4]/20">
            <div className="h-full w-full origin-left bg-[#f3eee4] transition-transform duration-100" style={{ transform: `scaleX(${frame / 14})` }} />
          </div>
          <p className="mt-4 tabular-nums opacity-60">00:00:{pad(frame * 2)}</p>
        </div>
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ film grain */

export function Grain() {
  const reduce = useReduce()
  if (reduce) return null
  // static tiled noise; the "boil" is a CSS steps() jump of the whole layer at ~10fps (compositor only, no JS)
  return (
    <div
      aria-hidden="true"
      className="grain pointer-events-none fixed left-0 top-0 z-[90] h-[110vh] w-[110vw] opacity-[0.028]"
      style={{ backgroundImage: "url(/grain.png)", backgroundSize: "192px 192px" }}
    />
  )
}

/* ------------------------------------------------------------------ HUD: scene counter + timecode */

export function Hud() {
  const sceneRef = useRef<HTMLSpanElement>(null)
  const tcRef = useRef<HTMLSpanElement>(null)
  const sideRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    let raf = 0
    const upd = () => {
      raf = 0
      const vh = window.innerHeight
      let cur = 0
      SCENES.forEach((s, i) => {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < vh * 0.5) cur = i
      })
      const max = Math.max(1, document.documentElement.scrollHeight - vh)
      const sec = Math.round((Math.min(1, window.scrollY / max) * 150))
      if (sceneRef.current) sceneRef.current.textContent = `${pad(cur + 1)}/${pad(SCENES.length)}`
      if (sideRef.current) sideRef.current.textContent = `${pad(cur + 1)}  ${SCENES[cur].name}`
      if (tcRef.current) tcRef.current.textContent = `00:${pad(Math.floor(sec / 60))}:${pad(sec % 60)}`
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(upd)
    }
    upd()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <>
    <div aria-hidden="true" className="pointer-events-none fixed right-4 top-1/2 z-[45] hidden -translate-y-1/2 md:block">
      <span ref={sideRef} className="block font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--lab)] opacity-70 [writing-mode:vertical-rl]">
        01  Opening
      </span>
    </div>
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-3 right-3 z-[45] flex items-center gap-2 font-mono text-[10px] font-medium uppercase leading-[1.5] tracking-[0.16em] text-[color:var(--lab)] md:bottom-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:text-[10.5px]"
    >
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
      <span className="hidden md:inline">Scene</span>
      <span ref={sceneRef} className="tabular-nums">01/08</span>
      <span className="opacity-60">&middot;</span>
      <span ref={tcRef} className="tabular-nums">00:00:00</span>
    </div>
    </>
  )
}

/* ------------------------------------------------------------------ scrubbed scene cuts */

// Scroll windows (section top as a fraction of the viewport height): wipe in, hold on the title card, wipe out.
const WIN = { in0: 0.86, in1: 0.64, out0: 0.5, out1: 0.24 }
const STRIPE: Record<string, string> = { "#E8452C": "#121212", "#F3EEE4": "#E8452C", "#11392C": "#F5CF57", "#F5CF57": "#121212", "#121212": "#F5CF57" }


export function Cuts() {
  const reduce = useReduce()
  const main = useRef<HTMLDivElement>(null)
  const stripe = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const bars = useRef<HTMLDivElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const peelShade = useRef<HTMLDivElement>(null)
  const curl = useRef<HTMLDivElement>(null)
  const curlBack = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduce) return
    let raf = 0
    let shown = -1
    let peeled = -1
    const upd = () => {
      raf = 0
      const vh = window.innerHeight
      let active = -1
      let phase = 0
      let p = 0
      for (let i = 1; i < SCENES.length; i++) {
        const el = document.getElementById(SCENES[i].id)
        if (!el) continue
        const shift = i === 1 ? 0.3 : 0
        const y = el.getBoundingClientRect().top / vh - shift
        if (y > WIN.in0 || y < WIN.out1) continue
        active = i
        if (y > WIN.in1) {
          phase = 0
          p = (WIN.in0 - y) / (WIN.in0 - WIN.in1)
        } else if (y > WIN.out0) {
          phase = 1
          p = 1
        } else {
          phase = 2
          p = (WIN.out0 - y) / (WIN.out0 - WIN.out1)
        }
        break
      }
      const m = main.current!
      const s = stripe.current!
      const r = root.current!
      if (active < 0) {
        r.style.visibility = "hidden"
        return
      }
      r.style.visibility = "visible"
      if (shown !== active) {
        shown = active
        const sec = document.getElementById(SCENES[active].id)!
        const col = (sec.dataset.sun ?? "#121212").toUpperCase()
        const sc2 = STRIPE[col] ?? "#121212"
        curlBack.current!.style.backgroundColor = sc2
        for (const [layer, c] of [[m, col], [s, sc2]] as const) for (const ch of Array.from(layer.children) as HTMLElement[]) ch.style.backgroundColor = c
        const dark = lumOf(col) < 0.2
        card.current!.style.color = dark ? "#F3EEE4" : "#121212"
        numRef.current!.textContent = `Chapter ${pad(active + 1)}`
        nameRef.current!.textContent = SCENES[active].name
      }
      const e = smooth(p)
      // transform-only wipes: a sheared panel (diagonal edge) or a scaled disc, never a clip-path repaint
      const W = window.innerWidth
      const H = vh
      const diag = (layer: HTMLElement, kind: "in" | "out", q: number) => {
        const [panel, disc] = Array.from(layer.children) as HTMLElement[]
        disc.style.visibility = "hidden"
        panel.style.visibility = "visible"
        panel.style.top = kind === "in" ? "0" : "-200%"
        const ty = ((100 - 130 * q + 30) / 100) * H
        panel.style.transform = `matrix(1,${(-0.3 * H) / W},0,1,0,${ty.toFixed(1)})`
      }
      const circle = (layer: HTMLElement, q: number) => {
        const [panel, disc] = Array.from(layer.children) as HTMLElement[]
        panel.style.visibility = "hidden"
        disc.style.visibility = "visible"
        const D = 2 * 1.4 * Math.sqrt((W * W + H * H) / 2)
        disc.style.width = disc.style.height = `${D.toFixed(0)}px`
        disc.style.transform = `translate3d(${(0.62 * W - D / 2).toFixed(1)}px,${(0.52 * H - D / 2).toFixed(1)}px,0) scale(${Math.max(0.0001, q).toFixed(4)})`
      }
      if (phase === 0) {
        if (active === 1) {
          circle(m, e)
          circle(s, Math.min(150 / 140, e + 8 / 140))
        } else {
          diag(m, "in", e)
          diag(s, "in", Math.min(1, e + 0.1))
        }
      } else if (phase === 1) {
        diag(m, "out", 0)
        diag(s, "out", 0)
      } else {
        diag(m, "out", e)
        diag(s, "out", Math.max(0, e - 0.12))
      }
      // title card: fades in near the end of the wipe, out as the wipe leaves; letterbox bars follow
      const op = phase === 0 ? smooth((p - 0.55) / 0.45) : phase === 1 ? 1 : 1 - smooth(p / 0.5)
      card.current!.style.opacity = String(op)
      // peel-on at every cut: the title card swings down from its top edge in 3D, and a dog-ear curls away (700ms)
      {
        const k = 1 - op
        card.current!.style.transformOrigin = "50% 0%"
        card.current!.style.transform = `perspective(1100px) translate3d(0, ${(k * 14).toFixed(1)}px, 0) rotateX(${(-k * 62).toFixed(1)}deg)`
        peelShade.current!.style.opacity = (k * 0.9).toFixed(2)
        if (phase >= 1 && peeled !== active) {
          peeled = active
          curl.current!.animate(
            [
              { transform: "scale(0) rotate(-6deg)", offset: 0 },
              { transform: "scale(1) rotate(0deg)", offset: 0.3 },
              { transform: "scale(1) rotate(0deg)", offset: 0.58 },
              { transform: "scale(0) rotate(-6deg)", offset: 1 },
            ],
            { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          )
        }
        if (phase === 0 && peeled === active) peeled = -1
      }
      bars.current!.style.opacity = String(op)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(upd)
    }
    upd()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
      cancelAnimationFrame(raf)
    }
  }, [reduce])

  if (reduce) return null
  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 invisible">
      <div ref={stripe} className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-[200%] w-full origin-top-left will-change-transform" style={{ transform: "translate3d(0,130vh,0)" }} />
        <div className="invisible absolute left-0 top-0 origin-center rounded-full will-change-transform" />
      </div>
      <div ref={main} className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-[200%] w-full origin-top-left will-change-transform" style={{ transform: "translate3d(0,130vh,0)" }} />
        <div className="invisible absolute left-0 top-0 origin-center rounded-full will-change-transform" />
      </div>
      <div ref={bars} className="absolute inset-0 opacity-0">
        <div className="absolute inset-x-0 top-0 h-[7vh] bg-[#0e0e0e]/85" />
        <div className="absolute inset-x-0 bottom-0 h-[7vh] bg-[#0e0e0e]/85" />
      </div>
      <div ref={peelShade} className="absolute inset-0 opacity-0" style={{ background: "linear-gradient(to bottom, rgb(0 0 0 / 0.38), transparent 55%)" }} />
      <div ref={curl} className="absolute bottom-0 right-0 h-[150px] w-[150px] origin-bottom-right will-change-transform" style={{ transform: "scale(0)" }}>
        {/* soft shadow the flap casts on the page */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 0% 0%, rgb(0 0 0 / 0.38), transparent 72%)", clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", transform: "translate3d(10px, 10px, 0)" }} />
        {/* back side of the page: the folded-over corner */}
        <div ref={curlBack} className="absolute inset-0" style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)", backgroundColor: "#121212" }}>
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgb(255 255 255 / 0.28), rgb(0 0 0 / 0.22) 70%)" }} />
        </div>
      </div>
      <div ref={card} className="absolute inset-0 grid place-items-center px-6 text-center opacity-0">
        <div>
          <span ref={numRef} className="block font-mono text-[11px] font-medium uppercase tracking-[0.3em]" />
          <span
            ref={nameRef}
            className="disp mt-5 block text-[clamp(2.6rem,8vw,7.5rem)] [font-variation-settings:'wdth'_70]"
          />
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ right-click menu */

export function ContextMenu() {
  const fine = useMedia("(hover: hover) and (pointer: fine)")
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const [copied, setCopied] = useState(false)
  const menu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!fine) return
    const onCtx = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t.closest("input, textarea, [contenteditable]")) return
      e.preventDefault()
      const w = 230
      const h = 190
      setPos({ x: Math.min(e.clientX, window.innerWidth - w - 8), y: Math.min(e.clientY, window.innerHeight - h - 8) })
    }
    const close = () => setPos(null)
    const key = (e: KeyboardEvent) => e.key === "Escape" && setPos(null)
    window.addEventListener("contextmenu", onCtx)
    window.addEventListener("click", close)
    window.addEventListener("keydown", key)
    window.addEventListener("scroll", close, { passive: true })
    window.addEventListener("resize", close)
    return () => {
      window.removeEventListener("contextmenu", onCtx)
      window.removeEventListener("click", close)
      window.removeEventListener("keydown", key)
      window.removeEventListener("scroll", close)
      window.removeEventListener("resize", close)
    }
  }, [fine])

  useEffect(() => {
    if (pos) menu.current?.querySelector<HTMLElement>("a,button")?.focus()
  }, [pos])

  const item =
    "flex min-h-10 w-full items-center justify-between gap-6 rounded-lg px-3 text-left font-mono text-[11px] font-medium uppercase tracking-[0.12em] hover:bg-[#121212] hover:text-[#f3eee4] focus-visible:bg-[#121212] focus-visible:text-[#f3eee4] focus-visible:outline-none"
  const nav = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return
    e.preventDefault()
    const els = Array.from(menu.current!.querySelectorAll<HTMLElement>("a,button"))
    const i = els.indexOf(document.activeElement as HTMLElement)
    els[(i + (e.key === "ArrowDown" ? 1 : -1) + els.length) % els.length].focus()
  }
  return (
    <AnimatePresence>
      {pos && (
        <motion.div
          ref={menu}
          role="menu"
          aria-label="Quick actions"
          onKeyDown={nav}
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0 round 14px)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0 round 14px)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          style={{ left: pos.x, top: pos.y }}
          className="fixed z-[120] w-[230px] rounded-[14px] border-[3px] border-white bg-[#f3eee4] p-1.5 text-[#121212] shadow-[0_24px_48px_-16px_rgb(0_0_0/0.45)]"
        >
          <p className="px-3 pb-1 pt-2 font-mono text-[9.5px] uppercase tracking-[0.2em] opacity-60">Take one</p>
          <a role="menuitem" href={links.resume} download="Mohit-Kumar-CV.pdf" className={item} onClick={() => setPos(null)}>
            Download CV <span aria-hidden="true">&darr;</span>
          </a>
          <button
            role="menuitem"
            type="button"
            className={item}
            onClick={async (e) => {
              e.stopPropagation()
              try {
                await navigator.clipboard.writeText(links.email)
              } catch {}
              setCopied(true)
              setTimeout(() => {
                setCopied(false)
                setPos(null)
              }, 900)
            }}
          >
            {copied ? "Copied" : "Copy email"} <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
          </button>
          <a role="menuitem" href={links.github} target="_blank" rel="noopener noreferrer" className={item} onClick={() => setPos(null)}>
            GitHub <span aria-hidden="true">&nearr;</span>
          </a>
          <button role="menuitem" type="button" className={item} onClick={() => (setPos(null), scrollToId("top"))}>
            Back to top <span aria-hidden="true">&uarr;</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
