"use client"

import { useEffect, useRef } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import type { Featured } from "@/lib/content"
import { CountUp, EASE, EASE_OUT, Label, ModeToggle, RollLink, tilt, useView } from "./kit"

export type CaseItem = Featured & { image: string }

const panel = {
  initial: { clipPath: "inset(100% 0% 0% 0%)" },
  animate: { clipPath: "inset(0% 0% 0% 0%)" },
  exit: { clipPath: "inset(100% 0% 0% 0%)" },
}

function Links({ f }: { f: CaseItem }) {
  return (
    <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] font-bold uppercase tracking-[0.1em]">
      {f.live && (
        <RollLink href={f.live} className="inline-flex h-12 items-center rounded-full border-[3px] border-white bg-vinyl px-6 text-cream shadow-[0_8px_18px_-10px_rgb(0_0_0/0.6)]">
          Live site ↗
        </RollLink>
      )}
      {f.repo && (
        <RollLink href={f.repo} className="inline-flex h-12 items-center rounded-full border-[3px] border-white bg-butter px-6 text-vinyl shadow-[0_8px_18px_-10px_rgb(0_0_0/0.6)]">
          Repository ↗
        </RollLink>
      )}
      {f.note && <span className="w-full font-sans text-[14px] font-normal normal-case tracking-normal text-muted">{f.note}</span>}
    </div>
  )
}

function Body({ f }: { f: CaseItem }) {
  const { mode } = useView()
  const steps = f.pipeline ? f.pipeline.split(" → ") : []
  return (
    <AnimatePresence mode="wait" initial={false}>
      {mode === "recruiter" ? (
        <motion.div
          key="r"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <Label className="mb-4">The problem</Label>
          <p className="max-w-xl font-display text-[clamp(1.55rem,2.3vw,2.2rem)] font-[750] leading-[1.12] [font-variation-settings:'wdth'_78]">{f.problem}</p>
          <dl className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {f.metrics.map((m) => (
              <div key={m.label} className="border-t-[3px] border-vinyl pt-4">
                <dt className="disp text-[clamp(2.9rem,4.6vw,4.8rem)] text-tomato [font-variation-settings:'wdth'_84]">
                  <CountUp value={m.value} />
                </dt>
                <dd className="mt-3 max-w-[16rem] text-[14.5px] leading-snug">{m.label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      ) : (
        <motion.div
          key="e"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          {steps.length > 0 && (
            <>
              <Label className="mb-5">Pipeline</Label>
              <ol className="relative mb-12 space-y-0 border-l-[3px] border-vinyl pl-7">
                {steps.map((s, k) => (
                  <li key={s} className="relative flex items-baseline gap-4 py-2.5">
                    <span aria-hidden="true" className="absolute -left-[33px] top-[1.05rem] h-[11px] w-[11px] rounded-full bg-tomato ring-2 ring-white" />
                    <span className="font-mono text-[11px] font-medium">{String(k + 1).padStart(2, "0")}</span>
                    <span className="disp text-[1.7rem] [font-variation-settings:'wdth'_84]">{s}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          <Label className="mb-4">What I built</Label>
          <p className="max-w-xl text-[17px] leading-[1.6]">{f.built}</p>
          {f.stack.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {f.stack.map((s) => (
                <li key={s} className="rounded-full border-2 border-vinyl bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium" style={{ transform: `rotate(${tilt(s.length, 0.45)}deg)` }}>
                  {s}
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function CaseStudy({
  items,
  index,
  onClose,
  onNav,
}: {
  items: CaseItem[]
  index: number | null
  onClose: () => void
  onNav: (i: number) => void
}) {
  const reduce = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const open = index !== null

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    window.__lenis?.stop()
    const html = document.documentElement
    const old = html.style.overflow
    html.style.overflow = "hidden"
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", key)
    const t = setTimeout(() => closeRef.current?.focus(), 700)
    return () => {
      clearTimeout(t)
      window.removeEventListener("keydown", key)
      html.style.overflow = old
      window.__lenis?.start()
      prev?.focus?.()
    }
  }, [open, onClose])

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [index])

  const f = index !== null ? items[index] : null
  const next = index !== null ? items[(index + 1) % items.length] : null

  return (
    <AnimatePresence>
      {f && next && index !== null && (
        <motion.div
          key="case"
          role="dialog"
          aria-modal="true"
          aria-label={`${f.title} case study`}
          className="theme-cream fixed inset-0 z-[90]"
          variants={panel}
          initial={reduce ? false : "initial"}
          animate="animate"
          exit={reduce ? undefined : "exit"}
          transition={{ duration: 0.95, ease: EASE }}
        >
          <div
            ref={scroller}
            data-lenis-prevent
            className="h-full overflow-y-auto overscroll-contain lg:grid lg:grid-cols-[1.08fr_1fr] lg:overflow-hidden"
          >
            {/* image side: forest field, screenshot as a sticker */}
            <div className="relative flex items-center bg-forest p-5 pt-24 sm:p-8 sm:pt-28 lg:h-full lg:p-14">
              <motion.div
                key={f.image}
                initial={reduce ? false : { scale: 0.8, rotate: -9, opacity: 0 }}
                animate={{ scale: 1, rotate: -1.5, opacity: 1 }}
                transition={{ type: "spring", stiffness: 150, damping: 17, delay: 0.25 }}
                className="sticker relative aspect-[16/10] w-full overflow-hidden rounded-[22px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.image} alt={`${f.title} screenshot`} className="absolute inset-0 h-full w-full object-cover" />
              </motion.div>
              <span aria-hidden="true" className="disp absolute bottom-3 left-5 hidden sm:block text-[clamp(4.5rem,10vw,10rem)] text-butter [font-variation-settings:'wdth'_80] sm:left-8 lg:bottom-6 lg:left-14">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* content side */}
            <div data-lenis-prevent className="relative px-5 pb-16 pt-10 sm:px-10 lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:px-14 lg:pt-28">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <Label>
                  {f.context} · {f.year}
                </Label>
                <ModeToggle fixed />
              </div>
              <motion.h2
                key={f.title}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.35 }}
                className="disp mb-12 text-[clamp(2.7rem,5.2vw,5.4rem)] [font-variation-settings:'wdth'_80]"
              >
                {f.title}
              </motion.h2>
              <Body f={f} />
              <div className="mt-14 border-t-[3px] border-vinyl pt-6">
                <Links f={f} />
              </div>
              <button
                type="button"
                onClick={() => onNav((index + 1) % items.length)}
                className="group mt-14 flex w-full items-end justify-between gap-6 text-left"
              >
                <span>
                  <Label className="mb-2">Next project</Label>
                  <span className="disp block text-[clamp(1.8rem,3vw,2.8rem)] [font-variation-settings:'wdth'_80] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-x-2">
                    {next.title}
                  </span>
                </span>
                <span aria-hidden="true" className="disp text-5xl text-tomato">
                  →
                </span>
              </button>
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="fixed right-4 top-4 z-10 flex h-12 items-center gap-3 rounded-full border-[3px] border-white bg-vinyl pl-5 pr-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-cream shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)] transition-transform duration-300 [transition-timing-function:var(--ease-out)] hover:rotate-2 sm:right-8 sm:top-6"
          >
            <span>Close</span>
            <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-tomato text-vinyl">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 1l10 10M11 1L1 11" />
              </svg>
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
