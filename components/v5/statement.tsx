"use client"
import { Sketch, SKETCH } from "./ink"

import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { education, person } from "@/lib/content"
import { Label, tilt, useReduce, Float } from "./kit"

type Tok = { t: string; em?: boolean } | { img: string; k: number }
const TOKENS: Tok[] = [
  ...["Dual-degree", "student", "building"].map((t) => ({ t })),
  { img: "/work/jobmatch.jpg", k: 0 },
  { t: "Python backends", em: true }, { t: "and" }, { img: "/work/aetheris.jpg", k: 1 }, { t: "LLM features.", em: true },
  ...["B.Tech", "CSE", "at"].map((t) => ({ t })), { t: "IIIT Dharwad", em: true },
  { t: `(CGPA ${education[0].score.replace("CGPA ", "")}),` },
  { img: "/work/rtos.jpg", k: 2 },
  ...["BS", "Data", "Science", "at"].map((t) => ({ t })), { t: "IIT Madras", em: true },
  { t: `(GPA ${education[1].score.replace("GPA ", "")}).` },
  ...["Looking", "for", "an", "internship", "where", "I", "own", "features"].map((t) => ({ t })),
  { img: "/work/kerala.jpg", k: 3 },
  { t: "end to end.", em: true },
]

// split multi-word tokens so each word reveals on its own
type Word = { t: string; em?: boolean } | { img: string; k: number }
const WORDS: Word[] = TOKENS.flatMap((tk): Word[] => ("t" in tk ? tk.t.split(" ").map((w) => ({ t: w, em: tk.em })) : [tk]))

function Piece({ w, i, n, p, reduce }: { w: Word; i: number; n: number; p: MotionValue<number>; reduce: boolean | null }) {
  const a = i / n
  const b = Math.min(1, a + 1.6 / n)
  const o = useTransform(p, [a, b], [0.18, 1])
  const y = useTransform(p, [a, b], [8, 0])
  const s = useTransform(p, [a, b], [0.7, 1])
  if ("img" in w) {
    return (
      <motion.span
        aria-hidden="true"
        style={reduce ? { opacity: 1, scale: 1 } : { opacity: o, scale: s }}
        className="mx-[0.12em] inline-block h-[0.78em] w-[1.25em] -translate-y-[0.06em] overflow-hidden rounded-[0.14em] border-[0.07em] border-white align-middle shadow-[0_6px_14px_-6px_rgb(0_0_0/0.4)]"
      >
        <span className="block h-full w-full" style={{ transform: `rotate(${tilt(w.k, 0.9)}deg) scale(1.2)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={w.img} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        </span>
      </motion.span>
    )
  }
  return (
    <motion.span style={reduce ? { opacity: 1, y: 0 } : { opacity: o, y }} className={`mr-[0.24em] inline-block ${w.em ? "text-[color:var(--accent)]" : ""}`}>
      {w.t}
    </motion.span>
  )
}

export function Statement() {
  const reduce = useReduce()
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] })
  const n = WORDS.length
  const text = WORDS.map((w) => ("t" in w ? w.t : "")).filter(Boolean).join(" ")
  return (
    <section id="intro" data-sun="#F3EEE4" data-acc="#E8452C" className="relative px-4 py-[clamp(7rem,15vw,13rem)] sm:px-8 lg:px-12">
      <Sketch d={SKETCH.a} color="#1F3FBF" className="top-[clamp(1.5rem,4vw,3.5rem)]" />
      <Float shape="blob" color="#E8452C" size={110} className="right-[6%] top-[8%]" depth={1.6} rot={10} rise={100} />
      <Float shape="star" color="#F5CF57" size={78} className="left-[5%] bottom-[10%] hidden md:block" depth={2.2} rot={-12} delay={0.2} rise={80} front />
      <Float shape="chip" color="#11392C" text="Hello" className="right-[10%] bottom-[22%] hidden md:block" depth={1.2} rot={6} delay={0.3} rise={60} />
      <Float shape="ring" color="#E8452C" size={64} className="left-[44%] top-[3%]" depth={2.6} rot={0} delay={0.4} rise={140} front />
      <div className="mx-auto grid max-w-[1800px] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,6fr)]">
        <Label className="pt-3">(01) About</Label>
        <div>
          <p
            ref={ref}
            aria-label={text}
            className="font-display text-[clamp(2.3rem,6.3vw,6.6rem)] font-[800] leading-[1.02] tracking-[-0.025em] [font-variation-settings:'wdth'_74]"
          >
            {WORDS.map((w, i) => (
              <Piece key={i} w={w} i={i} n={n} p={scrollYProgress} reduce={reduce} />
            ))}
          </p>
          <p className="mt-14 max-w-md font-mono text-[11px] font-medium uppercase leading-[1.9] tracking-[0.14em]">
            {person.roles.join(" · ")}
            <br />
            Based in {person.location}
          </p>
        </div>
      </div>
    </section>
  )
}
