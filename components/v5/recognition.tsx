"use client"

import { motion, useReducedMotion } from "framer-motion"
import { recognition } from "@/lib/content"
import { Display, Label, tilt } from "./kit"

/** Proof: giant numbers stamped onto the butter field. */
export function Recognition() {
  const reduce = useReducedMotion()
  return (
    <section id="recognition" data-sun="#F5CF57" data-acc="#121212" className="px-4 pb-[clamp(7rem,14vw,12rem)] pt-[clamp(7rem,14vw,12rem)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <Label>(05) Proof</Label>
        <div className="mb-14 mt-5">
          <Display lines={["Numbers,", "not adjectives"]} max="clamp(3.2rem,9.4vw,9.4rem)" />
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
          {recognition.map((r, i) => (
            <motion.div
              key={r.v}
              initial={reduce ? false : { opacity: 0, scale: 1.45, rotate: tilt(i, 4) + 8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: tilt(i, 1.1) }}
              viewport={{ once: true, margin: "0px 0px -14% 0px" }}
              transition={{ type: "spring", stiffness: 340, damping: 15, mass: 0.9, delay: (i % 3) * 0.1 }}
              className="relative rounded-[14px] border-4 border-vinyl p-4 sm:p-7"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-[7px] rounded-[8px] border-2 border-vinyl/70" />
              <dt className="disp relative text-[clamp(3.8rem,11.2vw,11.2rem)] [font-variation-settings:'wdth'_78]">{r.k}</dt>
              <dd className="relative mt-4 max-w-[22rem] font-mono text-[11px] font-medium uppercase leading-[1.65] tracking-[0.08em]">{r.v}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
