"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { education, person } from "@/lib/content"
import { Label } from "./kit"

// [text, emphasised]
const TOKENS: [string, boolean][] = [
  ["Dual-degree", false], ["student", false], ["building", false],
  ["Python backends", true], ["and", false], ["LLM features.", true],
  ["B.Tech", false], ["CSE", false], ["at", false], ["IIIT Dharwad", true],
  [`(CGPA ${education[0].score.replace("CGPA ", "")}),`, false], ["BS", false], ["Data Science", false], ["at", false], ["IIT Madras", true],
  [`(GPA ${education[1].score.replace("GPA ", "")}).`, false],
  ["Looking", false], ["for", false], ["an", false], ["internship", false], ["where", false], ["I", false], ["own", false],
  ["features", false], ["end", true], ["to", true], ["end.", true],
]

function Word({ t, i, n, p, em }: { t: string; i: number; n: number; p: MotionValue<number>; em: boolean }) {
  const a = i / n
  const b = Math.min(1, a + 1.4 / n)
  const o = useTransform(p, [a, b], [0.14, 1])
  const y = useTransform(p, [a, b], [6, 0])
  return (
    <motion.span style={{ opacity: o, y }} className={`mr-[0.26em] inline-block ${em ? "italic text-accent" : ""}`}>
      {t}
    </motion.span>
  )
}

export function Statement() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.82", "end 0.45"] })
  const n = TOKENS.reduce((a, [t]) => a + t.split(" ").length, 0)
  let idx = 0
  return (
    <section id="intro" data-sun="#F3EEE4" data-acc="#E8452C" className="ch-paper relative px-5 pb-[clamp(5rem,12vw,11rem)] pt-[clamp(3rem,6vw,6rem)] sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-[1800px] gap-10 lg:grid-cols-[1fr_5fr]">
        <Label className="pt-3">(01) About</Label>
        <div>
          <p
            ref={ref}
            aria-label={TOKENS.map(([t]) => t).join(" ")}
            className="font-display text-[clamp(2.2rem,5.4vw,5.6rem)] leading-[1.04] tracking-[-0.01em]"
          >
            {TOKENS.flatMap(([t, em]) =>
              t.split(" ").map((w) => {
                const k = idx++
                return reduce ? (
                  <span key={k} className={`mr-[0.26em] inline-block ${em ? "italic text-accent" : ""}`}>
                    {w}
                  </span>
                ) : (
                  <Word key={k} t={w} i={k} n={n} p={scrollYProgress} em={em} />
                )
              }),
            )}
          </p>
          <p className="mt-14 max-w-md font-mono text-[11px] uppercase leading-[1.9] tracking-[0.16em] text-muted">
            {person.roles.join(" · ")}
            <br />
            Based in {person.location}
          </p>
        </div>
      </div>
    </section>
  )
}
