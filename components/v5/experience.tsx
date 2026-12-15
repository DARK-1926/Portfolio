"use client"

import { useRef, type RefObject } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { experience, links, openSource } from "@/lib/content"
import { CountUp, Label, MaskLines, RollLink } from "./kit"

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
  const reduce = useReducedMotion()
  const last = i === n - 1
  const { scrollYProgress } = useScroll({ target: nextRef, offset: ["start end", "start 20%"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, last || reduce ? 1 : 0.93])
  const dim = useTransform(scrollYProgress, [0, 1], [0, last || reduce ? 0 : 0.35])
  return (
    <div ref={wrapRef} className={last ? "" : "min-h-[82vh]"}>
      <motion.article
        style={{ scale, top: `calc(5.5rem + ${i * 14}px)` }}
        className="sticky origin-top overflow-hidden rounded-[22px] bg-[#fbfaf6] p-6 shadow-[0_40px_80px_-40px_rgba(22,22,26,0.45)] ring-1 ring-[var(--line)] sm:p-10 lg:p-12"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-16">
          <div className="flex flex-col">
            <div className="flex items-start justify-between">
              <span className="font-display text-[clamp(5rem,11vw,10rem)] leading-[0.8] text-[var(--line)] [-webkit-text-stroke:1px_var(--ink)] [color:transparent]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Label className="pt-2">{it.period}</Label>
            </div>
            <h3 className="mt-8 font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.98]">{it.role}</h3>
            <p className="mt-2 text-muted">{it.org}</p>
            <div className="mt-auto pt-10">
              <p className="font-display text-[clamp(5rem,9vw,8.5rem)] leading-[0.85] text-accent">
                {/^\d/.test(it.big) ? <CountUp value={it.big} /> : it.big}
              </p>
              <p className="mt-3 max-w-[18rem] text-sm leading-snug text-muted">{it.bigLabel}</p>
            </div>
          </div>
          <div className="flex flex-col gap-8 self-center">
            {it.image && (
              <a
                href={it.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                className="group relative block overflow-hidden rounded-lg ring-1 ring-[var(--line)]"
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
            <ul className="space-y-4 text-[15px] leading-relaxed">
              {it.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            {it.link && (
              <RollLink href={it.link} className="font-mono text-[12px] uppercase tracking-[0.16em] text-accent">
                {it.link.includes("github") ? "More on GitHub ↗" : "Visit the live site ↗"}
              </RollLink>
            )}
          </div>
        </div>
        <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#16161a]" />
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
    <section id="experience" data-sun="#F3EEE4" data-acc="#E8452C" className="ch-paper px-5 pb-[clamp(5rem,10vw,9rem)] pt-[clamp(3rem,6vw,6rem)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <Label>(03) Experience</Label>
        <MaskLines
          lines={["Where I have", <i key="s" className="text-accent">shipped</i>]}
          className="mb-14 mt-4 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]"
        />
        <div>
          {items.map((it, i) => (
            <StackCard key={it.role} it={it} i={i} n={items.length} wrapRef={refs[i]} nextRef={refs[i + 1]} />
          ))}
        </div>
      </div>
    </section>
  )
}
