"use client"

import { useRef, type ReactNode } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { links, person } from "@/lib/content"
import { FitLines, scrollToId, useMedia, useView, useReduce } from "./kit"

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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/me-cut.png"
            alt="Portrait of Mohit Kumar"
            width={400}
            height={400}
            draggable={false}
            className="die-cut block h-auto w-full select-none"
          />
        </motion.div>
      </motion.div>

      {/* 3. label stickers */}
      {STICKERS.map((s, i) => (
        <StickerEl key={i} s={s} i={i} canDrag={canDrag} progress={scrollYProgress} />
      ))}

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
