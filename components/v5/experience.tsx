"use client"
import { Sketch, SKETCH } from "./ink"

import { useRef, type RefObject } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { experience, links, openSource } from "@/lib/content"
import { Draw, Mat } from "./extras"
import { CountUp, Display, Label, RollLink, tilt, useReduce, Float } from "./kit"

type Item = {
  role: string
  org: string
  period: string
  big: string
  bigLabel: string
  points: string[]
  link?: string
  image?: string
}

const items: Item[] = [
  { ...experience[0], big: "25%", bigLabel: "cut in cross-team data retrieval latency" },
  { ...experience[1], big: "2025→", bigLabel: "maintaining online.iiitdwd.ac.in with the developer team" },
  {
    role: "Open-source contributor",
    org: "augur · django-crm · IntelOwl",
    period: "2025 - 2026",
    big: "2",
    bigLabel: "merged pull requests",
    points: openSource.map((o) => `${o.repo}: ${o.detail}`),
    link: links.github,
  },
]

const ROT = [-1, 0.9, -0.6]

/** A sticker sheet: white card, 4px ink border, hard offset shadow, slightly rotated; stacks while scrolling. */
function StackCard({
  it,
  i,
  n,
  nextRef,
  wrapRef,
}: {
  it: Item
  i: number
  n: number
  nextRef?: RefObject<HTMLDivElement | null>
  wrapRef: RefObject<HTMLDivElement | null>
}) {
  const reduce = useReduce()
  const last = i === n - 1
  const { scrollYProgress } = useScroll({ target: nextRef, offset: ["start end", "start 20%"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, last || reduce ? 1 : 0.95])
  const rotate = useTransform(scrollYProgress, [0, 1], [ROT[i], last || reduce ? ROT[i] : ROT[i] * 0.3])
  return (
    <div ref={wrapRef} className={last ? "" : "md:min-h-[84vh]"}>
      <motion.article
        style={{ scale, rotate, top: `calc(6rem + ${i * 16}px)` }}
        className="theme-white relative origin-top will-change-transform rounded-[12px] border-4 border-vinyl p-6 shadow-[8px_8px_0_#121212] sm:p-10 md:sticky lg:p-12"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-16">
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <span
                aria-hidden="true"
                className="grid h-14 w-14 place-items-center rounded-full border-[3px] border-white bg-butter font-mono text-[15px] font-bold shadow-[0_6px_12px_-6px_rgb(0_0_0/0.5)]"
                style={{ transform: `rotate(${tilt(i + 2, 2.5)}deg)` }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <Label className="pt-2 text-right">{it.period}</Label>
            </div>
            <h3 className="disp mt-8 text-[clamp(2.4rem,4.2vw,4.1rem)] [font-variation-settings:'wdth'_80]">{it.role}</h3>
            <p className="mt-3 text-[15.5px] text-muted">{it.org}</p>
            <div className="mt-auto pt-10">
              <p className="disp text-[clamp(5rem,9vw,8.8rem)] text-tomato [font-variation-settings:'wdth'_84]">
                {it.big === "25%" ? (
                  <Draw kind="arrow" color="#121212">
                    <CountUp value={it.big} />
                  </Draw>
                ) : /^\d/.test(it.big) ? (
                  <CountUp value={it.big} />
                ) : (
                  it.big
                )}
              </p>
              <p className="mt-3 max-w-[18rem] text-[14.5px] leading-snug">{it.bigLabel}</p>
            </div>
          </div>
          <div className="flex flex-col gap-8 self-center">
            {it.image && (
              <a
                href={it.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block -rotate-1 overflow-hidden rounded-lg border-[3px] border-vinyl shadow-[5px_5px_0_#121212] transition-transform duration-500 [transition-timing-function:var(--ease-out)] hover:rotate-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={it.image}
                  alt="Screenshot of the live IIIT Dharwad online site"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover object-top transition-transform duration-[1200ms] [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"
                />
              </a>
            )}
            <ul className="space-y-4 text-[16.5px] leading-relaxed">
              {it.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.62em] h-2 w-2 shrink-0 rotate-45 bg-tomato" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            {it.link && (
              <RollLink
                href={it.link}
                className="inline-flex h-12 w-fit items-center rounded-full border-[3px] border-vinyl bg-butter px-6 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-vinyl"
              >
                {it.link.includes("github") ? "More on GitHub ↗" : "Visit the live site ↗"}
              </RollLink>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export function Experience() {
  const r0 = useRef<HTMLDivElement>(null)
  const r1 = useRef<HTMLDivElement>(null)
  const r2 = useRef<HTMLDivElement>(null)
  const refs = [r0, r1, r2]
  return (
    <section id="experience" data-sun="#F3EEE4" data-acc="#E8452C" className="relative isolate px-4 pb-[clamp(7rem,14vw,12rem)] pt-[clamp(7rem,14vw,12rem)] sm:px-8 lg:px-12">
      <Sketch d={SKETCH.b} color="#1F3FBF" className="top-[clamp(1.5rem,4vw,3.5rem)]" />
      <Mat />
      <Float shape="squig" color="#E8452C" size={130} className="right-[4%] top-[6%] hidden md:block" depth={1.4} rot={-6} rise={90} />
      <Float shape="star" color="#11392C" size={70} className="left-[3%] top-[22%] hidden md:block" depth={2.2} rot={14} delay={0.2} rise={110} front />
      <Float shape="dot" color="#F5CF57" size={56} className="right-[7%] bottom-[8%]" depth={2.4} rot={0} delay={0.3} rise={70} front />
      <div className="mx-auto max-w-[1500px]">
        <Label>(03) Experience</Label>
        <div className="mb-14 mt-5">
          <Display fill="/work/kerala.jpg" lines={["Where I have", "shipped"]} max="clamp(3.2rem,9.4vw,9.4rem)" />
        </div>
        <div className="space-y-10 md:space-y-0">
          {items.map((it, i) => (
            <StackCard key={it.role} it={it} i={i} n={items.length} wrapRef={refs[i]} nextRef={refs[i + 1]} />
          ))}
        </div>
      </div>
    </section>
  )
}
