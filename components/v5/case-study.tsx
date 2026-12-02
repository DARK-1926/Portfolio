"use client"

import { useEffect, useRef } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import type { Featured } from "@/lib/content"
import { CountUp, EASE, EASE_OUT, Label, ModeToggle, RollLink, useView } from "./kit"

export type CaseItem = Featured & { image: string }

const panel = {
  initial: { clipPath: "inset(100% 0% 0% 0%)" },
  animate: { clipPath: "inset(0% 0% 0% 0%)" },
  exit: { clipPath: "inset(100% 0% 0% 0%)" },
}

function Links({ f }: { f: CaseItem }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[12px] uppercase tracking-[0.16em]">
      {f.live && <RollLink href={f.live}>Live site ↗</RollLink>}
      {f.repo && <RollLink href={f.repo}>Repository ↗</RollLink>}
      {f.note && <span className="normal-case tracking-normal text-muted">{f.note}</span>}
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
          <p className="max-w-xl font-display text-[clamp(1.6rem,2.3vw,2.2rem)] leading-[1.15]">{f.problem}</p>
          <dl className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {f.metrics.map((m) => (
              <div key={m.label} className="border-t border-[var(--line)] pt-4">
                <dt className="font-display text-[clamp(2.8rem,4.4vw,4.6rem)] leading-none text-accent">
                  <CountUp value={m.value} />
                </dt>
                <dd className="mt-3 max-w-[16rem] text-[14px] leading-snug text-muted">{m.label}</dd>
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
              <ol className="relative mb-12 space-y-0 border-l border-[var(--line)] pl-7">
                {steps.map((s, k) => (
                  <li key={s} className="relative flex items-baseline gap-4 py-2.5">
                    <span aria-hidden="true" className="absolute -left-[34px] top-[1.15rem] h-[7px] w-[7px] rounded-full bg-accent" />
                    <span className="font-mono text-[11px] text-muted">{String(k + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[1.7rem] leading-none">{s}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          <Label className="mb-4">What I built</Label>
          <p className="max-w-xl text-[16px] leading-[1.65]">{f.built}</p>
          {f.stack.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {f.stack.map((s) => (
                <li key={s} className="rounded-full border border-[var(--line)] px-3.5 py-1.5 font-mono text-[11px]">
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
          className="ch-dark fixed inset-0 z-[90]"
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
            {/* image side */}
            <div className="relative flex items-center bg-[#0b0b0d] p-5 pt-20 sm:p-8 sm:pt-24 lg:h-full lg:p-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
              <motion.img
                key={f.image}
                src={f.image}
                alt={`${f.title} screenshot`}
                initial={reduce ? false : { scale: 1.25 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, ease: EASE_OUT, delay: 0.1 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              </div>
              <span className="absolute bottom-4 left-5 font-display text-[clamp(4rem,9vw,9rem)] leading-[0.8] text-[#f1eee8] sm:left-8 lg:bottom-8 lg:left-12">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* content side */}
            <div data-lenis-prevent className="relative px-5 pb-16 pt-10 sm:px-10 lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:px-14 lg:pt-28">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <Label>
                  {f.context} · {f.year}
                </Label>
                <ModeToggle className="case-toggle" />
              </div>
              <motion.h2
                key={f.title}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.35 }}
                className="mb-12 font-display text-[clamp(2.8rem,5.2vw,5.4rem)] leading-[0.95] tracking-[-0.01em]"
              >
                {f.title}
              </motion.h2>
              <Body f={f} />
              <div className="mt-14 border-t border-[var(--line)] pt-6">
                <Links f={f} />
              </div>
              <button
                type="button"
                data-cursor="hover"
                onClick={() => onNav((index + 1) % items.length)}
                className="group mt-14 flex w-full items-end justify-between gap-6 text-left"
              >
                <span>
                  <Label className="mb-2">Next project</Label>
                  <span className="block font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-none transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-x-2">
                    {next.title}
                  </span>
                </span>
                <span aria-hidden="true" className="font-display text-4xl leading-none text-accent">
                  →
                </span>
              </button>
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            data-cursor="Close"
            aria-label="Close case study"
            className="fixed right-5 top-5 z-10 flex h-12 items-center gap-3 rounded-full bg-[#f1eee8] pl-5 pr-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0e0e10] sm:right-8 sm:top-6"
          >
            <span>Close</span>
            <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-[#0e0e10] text-[#f1eee8]">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M1 1l10 10M11 1L1 11" />
              </svg>
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
