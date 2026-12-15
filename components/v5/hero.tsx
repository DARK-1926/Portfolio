"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { animate, motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion"
import { links, person } from "@/lib/content"
import { Float, FitLines, scrollToId, useMedia, useView, useReduce, usePhone } from "./kit"

type Spec = {
  text: ReactNode
  cls: string
  pos: string
  rot: number
  show?: string
  depth: number
  dx: number
  hint?: boolean
}

// Collage around the portrait. Phone shows the first and last only (the others are hidden below md).
const STICKERS: Spec[] = [
  { text: "Backend + LLM", cls: "bg-butter text-vinyl rounded-full px-5 py-3 text-[12px]", pos: "left-[4%] top-[52%] md:left-[4%] md:top-[44%]", rot: -7, depth: -90, dx: -26, hint: true },
  { text: "IIIT Dharwad · 9.29", cls: "bg-cream text-vinyl rounded-full px-5 py-3 text-[12px]", pos: "md:left-[54%] md:top-[18%]", rot: 5, depth: -150, dx: 12, show: "hidden md:block" },
  { text: "IIT Madras · 9.56", cls: "bg-vinyl text-cream rounded-full px-5 py-3 text-[12px]", pos: "md:right-[3%] md:top-[56%]", rot: -4, depth: -60, dx: 24, show: "hidden md:block" },
  {
    text: (
      <span className="block text-center leading-[1.35]">
        Open to
        <br />
        internships
        <br />
        <span className="text-[15px] tracking-[0.04em]">2027</span>
      </span>
    ),
    cls: "bg-forest text-cream grid h-[118px] w-[118px] place-items-center rounded-full text-[10.5px] md:h-[140px] md:w-[140px] md:text-[11.5px]",
    pos: "right-[5%] top-[58%] md:right-auto md:left-[21%] md:top-[63%]",
    rot: 9,
    depth: -40,
    dx: -20,
  },
]

function StickerEl({ s, i, canDrag, progress }: { s: Spec; i: number; canDrag: boolean; progress: MotionValue<number> }) {
  const reduce = useReduce()
  const { ready } = useView()
  const y = useTransform(progress, [0, 0.85], [0, reduce ? 0 : s.depth])
  const x = useTransform(progress, [0, 0.85], ["0vw", reduce ? "0vw" : `${s.dx}vw`])
  const o = useTransform(progress, [0.5, 0.85], [1, reduce ? 1 : 0])
  return (
    <motion.div className={`absolute z-20 ${s.pos} ${s.show ?? ""}`} style={{ y, x, opacity: o }}>
      <motion.div
        drag={canDrag}
        dragSnapToOrigin
        dragElastic={0.35}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 16 }}
        whileDrag={{ scale: 1.1, rotate: 0, zIndex: 40 }}
        whileHover={canDrag ? { scale: 1.05 } : undefined}
        initial={{ scale: 0.55, rotate: s.rot + (i % 2 ? 22 : -22), opacity: 0 }}
        animate={ready || reduce ? { scale: 1, rotate: s.rot, opacity: 1 } : undefined}
        transition={{ type: "spring", stiffness: 110, damping: 19, delay: reduce ? 0 : 0.6 + i * 0.12 }}
        className={`sticker select-none whitespace-nowrap font-mono font-bold uppercase tracking-[0.08em] ${s.cls} ${canDrag ? "cursor-grab touch-none active:cursor-grabbing" : ""}`}
      >
        {s.text}
        {s.hint && canDrag && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 left-3 font-mono text-[10px] font-medium tracking-[0.14em] text-[color:var(--lab)]"
          >
            ↖ drag the stickers
          </span>
        )}
      </motion.div>
    </motion.div>
  )
}


/** Tomato duotone portrait with a feathered colour lens that drifts across the face on load, then follows the cursor or finger. Transform + opacity only. */
function RevealPortrait() {
  const reduce = useReduce()
  const { ready } = useView()
  const big = useMedia("(min-width: 768px)")
  const phone = usePhone()
  const box = useRef<HTMLDivElement>(null)
  const D = big ? 280 : 250
  const cx = useMotionValue(0)
  const cy = useMotionValue(0)
  const sx = useSpring(cx, { stiffness: 140, damping: 20, mass: 0.7 })
  const sy = useSpring(cy, { stiffness: 140, damping: 20, mass: 0.7 })
  const lx = useTransform(sx, (v) => v - D / 2)
  const ly = useTransform(sy, (v) => v - D / 2)
  const nx = useTransform(lx, (v) => -v)
  const ny = useTransform(ly, (v) => -v)
  const o = useMotionValue(0)
  const touched = useRef(false)
  const [pw, setPw] = useState(400)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setPw(el.offsetWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // place the lens, drift once across the face, then hand over to the pointer
  useEffect(() => {
    const el = box.current
    if (!el) return
    const w = el.offsetWidth
    const h = el.offsetHeight
    cx.jump(w * 0.3)
    cy.jump(h * 0.36)
    if (reduce) {
      o.set(1)
      cx.jump(w * 0.5)
      cy.jump(h * 0.4)
      sx.jump(w * 0.5)
      sy.jump(h * 0.4)
      return
    }
    if (!ready) return
    if (phone) {
      // no drift on touch devices: the lens waits in place and follows the finger
      const a = animate(o, 1, { duration: 0.6, delay: 0.9 })
      return () => a.stop()
    }
    const a1 = animate(o, 1, { duration: 0.6, delay: 0.9 })
    const path = [
      [0.3, 0.36],
      [0.52, 0.3],
      [0.74, 0.42],
      [0.5, 0.52],
    ]
    let i = 0
    let stopped = false
    const step = () => {
      if (stopped || touched.current) return
      const [x, y] = path[i++ % path.length]
      cx.set(w * x)
      cy.set(h * y)
      if (i < path.length + 1) timer = window.setTimeout(step, 620)
    }
    let timer = window.setTimeout(step, 1000)
    return () => {
      stopped = true
      clearTimeout(timer)
      a1.stop()
    }
  }, [ready, reduce, phone, cx, cy, sx, sy, o])

  useEffect(() => {
    if (reduce) return
    const el = box.current
    if (!el) return
    const on = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      if (!r.width) return
      const k = el.offsetWidth / r.width
      const x = (e.clientX - r.left) * k
      const y = (e.clientY - r.top) * k
      // only take over while the pointer is near the portrait
      if (x < -D || y < -D || x > el.offsetWidth + D || y > el.offsetHeight + D) return
      touched.current = true
      cx.set(Math.max(0, Math.min(el.offsetWidth, x)))
      cy.set(Math.max(0, Math.min(el.offsetHeight, y)))
      o.set(1)
    }
    window.addEventListener("pointermove", on, { passive: true })
    window.addEventListener("pointerdown", on, { passive: true })
    return () => {
      window.removeEventListener("pointermove", on)
      window.removeEventListener("pointerdown", on)
    }
  }, [reduce, cx, cy, o, D])

  const mask = "radial-gradient(circle closest-side, #000 58%, transparent 100%)"
  return (
    <div ref={box} className="relative w-full">
      {/* the die-cut filter sits on the static portrait only (same alpha as the lens), so the moving lens never re-runs it */}
      <div className="die-cut">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/me-cut-hd.webp"
          alt="Portrait of Mohit Kumar"
          width={1475}
          height={1510}
          draggable={false}
          className="block h-auto w-full select-none"
          style={{ filter: "grayscale(1) contrast(1.05)" }}
        />
      </div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 overflow-hidden rounded-full"
        style={{ width: D, height: D, x: lx, y: ly, opacity: o, WebkitMaskImage: mask, maskImage: mask }}
      >
        <motion.div className="absolute left-0 top-0" style={{ x: nx, y: ny, width: pw }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/me-cut-hd.webp" alt="" draggable={false} className="block h-auto w-full select-none" style={{ filter: "saturate(1.2)" }} />
        </motion.div>
      </motion.div>
    </div>
  )
}

export function Hero() {
  const reduce = useReduce()
  const { ready } = useView()
  const ref = useRef<HTMLElement>(null)
  const canDrag = useMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)")
  const phone = useMedia("(max-width: 767px)")
  // scroll = a slow dolly in: the pinned stage lasts 200vh (120vh on phones); reduced motion = no pin
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const R = !!reduce
  const nameL = useTransform(scrollYProgress, [0, 0.85], ["0%", R ? "0%" : "-62%"])
  const nameR = useTransform(scrollYProgress, [0, 0.85], ["0%", R ? "0%" : "62%"])
  const sPort = useTransform(scrollYProgress, [0, 0.85], [1, R ? 1 : 2.3])
  const rPort = useTransform(scrollYProgress, [0, 0.85], [-4, R ? -4 : 0])
  const ctaO = useTransform(scrollYProgress, [0, 0.12], [1, R ? 1 : 0])
  const pinH = R ? "h-[100svh]" : phone ? "h-[220vh]" : "h-[300vh]"

  return (
    <section ref={ref} id="top" data-sun="#E8452C" data-acc="#121212" className={`relative ${pinH}`}>
      <div className="sticky top-0 h-[100svh] min-h-[640px] overflow-hidden">
      {/* 1. the name, each line fitted edge to edge with its own width */}
      <div className="absolute inset-x-[3.5vw] top-[84px] z-0 sm:top-[88px]">
        <FitLines
          as="h1"
          lines={["Mohit", "Kumar"]}
          className="text-[color:var(--fg)]"
          heightBudget={(host) => (host.parentElement?.clientHeight ?? 800) - 84 - 132}
          lineX={[nameL, nameR]}
        />
      </div>

      {/* 2. the portrait: die-cut sticker overlapping both lines */}
      <motion.div
        className="absolute right-[9%] top-[31%] z-10 w-[min(66vw,300px)] md:right-[17%] md:top-[26%] md:w-[min(30vw,430px)]"
        style={{ scale: sPort, rotate: rPort }}
      >
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={ready || reduce ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
        >
          <RevealPortrait />
        </motion.div>
      </motion.div>

      {/* 3. label stickers */}
      {STICKERS.map((s, i) => (
        <StickerEl key={i} s={s} i={i} canDrag={canDrag} progress={scrollYProgress} />
      ))}

      <Float shape="star" color="#F5CF57" size={92} className="left-[44%] top-[12%] hidden md:block" depth={1.8} rot={12} delay={1.2} rise={90} front />
      <Float shape="squig" color="#121212" size={120} className="right-[4%] top-[20%] hidden md:block" depth={1.2} rot={-8} delay={1.4} rise={60} />
      <Float shape="dot" color="#F3EEE4" size={46} className="left-[8%] top-[30%] md:left-[3%] md:top-[26%]" depth={2.2} rot={0} delay={1.0} rise={50} front />
      {/* 4. CTAs + one-line context */}
      <div className="absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-[1800px] flex-col gap-4 px-[3.5vw] pb-5 sm:flex-row sm:items-end sm:justify-between sm:pb-7">
        <motion.div style={{ opacity: ctaO }}>
        <motion.div
          className="flex gap-3"
          initial={{ opacity: 0, y: 24 }}
          animate={ready || reduce ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            type="button"
            onClick={() => scrollToId("work")}
            className="inline-flex h-12 items-center rounded-full border-[3px] border-white bg-vinyl px-7 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-cream shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)] transition-transform duration-300 [transition-timing-function:var(--ease-out)] hover:-translate-y-1 hover:-rotate-2"
          >
            See work ↓
          </button>
          <a
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-full border-[3px] border-white bg-cream px-7 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-vinyl shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)] transition-transform duration-300 [transition-timing-function:var(--ease-out)] hover:-translate-y-1 hover:rotate-2"
          >
            Resume ↗
          </a>
        </motion.div>
        </motion.div>
        <motion.p
          className="max-w-[64ch] font-mono text-[11px] font-medium uppercase leading-[1.7] tracking-[0.12em] text-[color:var(--lab)] sm:text-right"
          initial={{ opacity: 0 }}
          animate={ready || reduce ? { opacity: 1 } : undefined}
          transition={{ duration: 1.1, delay: 1.3 }}
        >
          {person.roles[0]} · {person.location}
          <br className="hidden sm:block" />
          <span className="hidden sm:inline">IIIT Dharwad + IIT Madras · Open to 2027 internships</span>
        </motion.p>
      </div>
      </div>
    </section>
  )
}
