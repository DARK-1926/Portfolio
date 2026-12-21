"use client"
import { Sketch, SKETCH } from "./ink"

import { useRef, useState } from "react"
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion"
import { alsoBuilt } from "@/lib/content"
import { Display, EASE_OUT, Label, useCanHover, useMedia, useView, useReduce, useLive, Float } from "./kit"

const rows = alsoBuilt.filter((a) => a.title !== "DevRhythm")

type Drop = { id: number; x: number; y: number; rot: number; row: number }
const MAX_DROPS = 6
const LIFE = 700

function Thumb({ row }: { row: (typeof rows)[number] }) {
  return row.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={row.image} alt="" className="h-full w-full object-cover object-top" />
  ) : (
    <div className="flex h-full w-full flex-col justify-between bg-butter p-3 text-vinyl">
      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em]">Paper replication</span>
      <span className="disp text-[2.6rem] [font-variation-settings:'wdth'_80]">12.04%</span>
      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em]">MRR vs 12.45% reported</span>
    </div>
  )
}

function Row({ r, i, dim, fine, onEnter }: { r: (typeof rows)[number]; i: number; dim: boolean; fine: boolean; onEnter: () => void }) {
  const reduce = useReduce()
  const { kin } = useView()
  const hover = useMotionValue(0)
  const hs = useSpring(hover, { stiffness: 220, damping: 22 })
  const zero = useMotionValue(0)
  const wide = useMedia("(min-width: 640px)")
  // phones: fixed width, so titles never reflow while scrolling
  const liRef = useRef<HTMLLIElement>(null)
  const live = useLive(liRef)
  const w = useTransform([kin ?? zero, hs], ([k, h]: number[]) => (wide && live.current ? Math.round((62 + 30 * Math.min(1, k * 0.6 + h)) * 2) / 2 : 62))
  const fvs = useMotionTemplate`"wdth" ${w}`
  const isRepo = r.url.includes("github")
  return (
    <motion.li
      ref={liRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.04 }}
      className="border-b-2 border-[color:var(--line)] first:border-t-2"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hover.set(1)
        onEnter()
      }}
      onPointerLeave={() => hover.set(0)}
    >
      <a
        href={r.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid w-full grid-cols-[2.2rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 py-6 transition-opacity duration-300 sm:grid-cols-[3.2rem_minmax(0,1.5fr)_minmax(0,1fr)_auto] sm:gap-x-6 sm:gap-y-0 sm:py-8"
        style={{ opacity: dim ? 0.32 : 1 }}
      >
        <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted">{String(i + 1).padStart(2, "0")}</span>
        <motion.span
          className="disp block text-[clamp(2.1rem,4.4vw,4.5rem)] sm:whitespace-nowrap"
          style={reduce ? { fontVariationSettings: "'wdth' 80" } : { fontVariationSettings: fvs }}
        >
          {r.title}
        </motion.span>
        <span className="col-start-2 max-w-[30rem] text-[15.5px] leading-snug text-muted sm:col-start-auto">{r.line}</span>
        <span className="col-start-2 flex items-center gap-3 justify-self-start sm:col-start-auto sm:justify-self-end">
          {!fine && r.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={r.image} alt="" loading="lazy" className="h-11 w-[4.4rem] -rotate-3 rounded-md border-[3px] border-white object-cover object-top shadow-[0_6px_12px_-6px_rgb(0_0_0/0.6)]" />
          )}
          <span className="inline-flex h-11 items-center rounded-full bg-butter px-4 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-vinyl transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:-rotate-3 group-hover:scale-105">
            {isRepo ? "Repo" : "Live"} ↗
          </span>
        </span>
      </a>
    </motion.li>
  )
}

export function AlsoBuilt() {
  const fine = useCanHover()
  const reduce = useReduce()
  const [hover, setHover] = useState<number | null>(null)
  const [drops, setDrops] = useState<Drop[]>([])
  const last = useRef({ x: -999, y: -999 })
  const seq = useRef(0)
  const trail = fine && !reduce

  // Photo trail (named effect 2): dropping a screenshot sticker every ~110px of travel, max 6 alive
  const onMove = (e: React.PointerEvent) => {
    if (!trail || hover === null || e.pointerType !== "mouse") return
    const dx = e.clientX - last.current.x
    const dy = e.clientY - last.current.y
    if (Math.hypot(dx, dy) < 110) return
    last.current = { x: e.clientX, y: e.clientY }
    const id = ++seq.current
    const rot = ((id * 37) % 13) - 6
    setDrops((d) => [...d.slice(-(MAX_DROPS - 1)), { id, x: e.clientX, y: e.clientY, rot, row: hover }])
    setTimeout(() => setDrops((d) => d.filter((q) => q.id !== id)), LIFE)
  }

  return (
    <section id="also" data-sun="#121212" data-acc="#F5CF57" className="relative isolate px-4 pb-[clamp(7rem,14vw,12rem)] pt-[clamp(7rem,14vw,12rem)] sm:px-8 lg:px-12">
      <Sketch d={SKETCH.a} color="#F5CF57" className="top-[clamp(1.5rem,4vw,3.5rem)]" />
      <Float shape="star" color="#F5CF57" size={92} className="right-[5%] top-[7%] hidden md:block" depth={1.8} rot={12} rise={100} />
      <Float shape="blob" color="#E8452C" size={72} className="left-[3%] bottom-[8%]" depth={2.2} rot={-8} delay={0.2} rise={80} />
      <Float shape="chip" color="#F3EEE4" text="Side quests" className="right-[8%] bottom-[14%] hidden md:block" depth={1.4} rot={-6} delay={0.3} rise={60} />
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>(04) Also built</Label>
            <div className="mt-5">
              <Display lines={["Smaller", "experiments"]} max="clamp(3.2rem,9.4vw,9.4rem)" />
            </div>
          </div>
          <Label className="max-w-[16rem]">{rows.length} projects · live links where they exist</Label>
        </div>

        <ul onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
          {rows.map((r, i) => (
            <Row key={r.title} r={r} i={i} fine={fine} dim={trail && hover !== null && hover !== i} onEnter={() => setHover(i)} />
          ))}
        </ul>
      </div>

      {trail && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
          <AnimatePresence>
            {drops.map((d) => (
              <motion.div
                key={d.id}
                className="sticker absolute h-[122px] w-[196px] overflow-hidden rounded-[10px]"
                style={{ left: d.x - 98, top: d.y - 61 }}
                initial={{ scale: 0.5, opacity: 0, rotate: d.rot * 3 }}
                animate={{ scale: 1, opacity: 1, rotate: d.rot }}
                exit={{ scale: 0.6, opacity: 0, rotate: d.rot * 2, transition: { duration: 0.3, ease: EASE_OUT } }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
              >
                <Thumb row={rows[d.row]} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  )
}
