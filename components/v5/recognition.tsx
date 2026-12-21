"use client"
import { Sketch, SKETCH } from "./ink"

import { motion } from "framer-motion"
import { recognition } from "@/lib/content"
import { Draw } from "./extras"
import { Display, Label, SlotNumber, tilt, Float } from "./kit"

/** Proof: giant numbers stamped onto the butter field. */
export function Recognition() {
  return (
    <section id="recognition" data-sun="#F5CF57" data-acc="#121212" className="relative px-4 pb-[clamp(7rem,14vw,12rem)] pt-[clamp(7rem,14vw,12rem)] sm:px-8 lg:px-12">
      <Sketch d={SKETCH.b} color="#121212" className="top-[clamp(1.5rem,4vw,3.5rem)]" />
      <Float shape="blob" color="#E8452C" size={100} className="right-[4%] top-[6%]" depth={1.6} rot={8} rise={100} />
      <Float shape="star" color="#121212" size={74} className="left-[4%] bottom-[10%] hidden md:block" depth={2.2} rot={-12} delay={0.2} rise={90} front />
      <Float shape="ring" color="#F3EEE4" size={70} className="right-[12%] bottom-[12%] hidden md:block" depth={2.6} rot={0} delay={0.3} rise={120} front />
      <div className="mx-auto max-w-[1500px]">
        <Label>(05) Proof</Label>
        <div className="mb-14 mt-5">
          <Display lines={["Numbers,", "not adjectives"]} fill="/work/jobmatch.jpg" max="clamp(3.2rem,9.4vw,9.4rem)" />
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
          {recognition.map((r, i) => (
            <motion.div
              key={r.v}
              initial={{ opacity: 0, scale: 1.12, rotate: tilt(i, 2) + 3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: tilt(i, 1.1) }}
              viewport={{ once: true, margin: "0px 0px -14% 0px" }}
              transition={{ type: "spring", stiffness: 120, damping: 20, mass: 1, delay: (i % 3) * 0.1 }}
              className="relative rounded-[14px] border-4 border-vinyl p-4 sm:p-7"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-[7px] rounded-[8px] border-2 border-vinyl/70" />
              <dt className="disp relative text-[clamp(3.8rem,11.2vw,11.2rem)] [font-variation-settings:'wdth'_78]">{r.k === "25%" ? <Draw kind="circle" color="#E8452C"><SlotNumber value={r.k} /></Draw> : r.k === "4th" ? <Draw kind="underline" color="#E8452C"><SlotNumber value={r.k} /></Draw> : r.k === "26/26" ? <Draw kind="arrow" color="#121212" box="-top-[15%] right-[2%] h-[26%] w-[22%] [transform:scaleX(-1)]"><SlotNumber value={r.k} /></Draw> : <SlotNumber value={r.k} />}</dt>
              <dd className="relative mt-4 max-w-[22rem] font-mono text-[11px] font-medium uppercase leading-[1.65] tracking-[0.08em]">{r.v}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
