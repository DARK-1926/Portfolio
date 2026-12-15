"use client"

import { useState } from "react"
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "framer-motion"
import { alsoBuilt } from "@/lib/content"
import { EASE_OUT, Label, MaskLines, Roll, useCanHover } from "./kit"

const rows = alsoBuilt.filter((a) => a.title !== "DevRhythm")

export function AlsoBuilt() {
  const fine = useCanHover()
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 160, damping: 20, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 160, damping: 20, mass: 0.6 })
  const vx = useVelocity(sx)
  const rot = useSpring(useTransform(vx, [-1500, 1500], [-9, 9], { clamp: true }), { stiffness: 120, damping: 18 })
  const side = useMotionValue(0) // 1 when pointer is in the right 40% of the viewport
  const previewX = useTransform(side, (s) => (s ? -312 : 32))
  const preview = fine && !reduce

  return (
    <section
      id="also"
      data-sun="#121212" data-acc="#F5CF57"
      className="ch-paper px-5 pb-[clamp(5rem,10vw,9rem)] pt-[clamp(2rem,5vw,5rem)] sm:px-8 lg:px-12"
      onPointerMove={(e) => {
        x.set(e.clientX)
        y.set(e.clientY)
        side.set(e.clientX > window.innerWidth * 0.6 ? 1 : 0)
      }}
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>(04) Also built</Label>
            <MaskLines
              lines={["Smaller", <i key="s" className="text-accent">experiments</i>]}
              className="mt-4 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]"
            />
          </div>
          <Label className="max-w-[16rem]">{rows.length} projects · live links where they exist</Label>
        </div>

        <ul className="border-t border-[var(--line)]" onPointerLeave={() => setHover(null)}>
          {rows.map((r, i) => {
            const isLive = r.url.startsWith("http")
            return (
              <motion.li
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.04 }}
                className="border-b border-[var(--line)]"
                onPointerEnter={() => setHover(i)}
              >
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-dot={preview ? "" : undefined}
                  className="roll-host group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 py-6 transition-[padding,opacity] duration-500 [transition-timing-function:var(--ease-out)] sm:grid-cols-[4rem_1.2fr_1fr_auto] sm:py-8 lg:hover:pl-5"
                  style={{ opacity: hover === null || hover === i || !preview ? 1 : 0.35 }}
                >
                  <span className="font-mono text-[11px] tracking-[0.16em] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(2rem,4.6vw,4.4rem)] leading-[1]">
                    <Roll>{r.title}</Roll>
                  </span>
                  <span className="order-last col-span-3 col-start-1 text-[14px] leading-snug text-muted sm:order-none sm:col-span-1 sm:col-start-auto">
                    {r.line}
                  </span>
                  <span className="flex items-center gap-4 justify-self-end">
                    {r.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={r.image}
                        alt=""
                        loading="lazy"
                        className="h-11 w-[4.5rem] rounded-sm object-cover object-top lg:hidden"
                      />
                    )}
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      {isLive && r.url.includes("github") ? "Repo" : "Live"} ↗
                    </span>
                  </span>
                </a>
              </motion.li>
            )
          })}
        </ul>
      </div>

      {preview && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40"
          style={{ x: sx, y: sy }}
        >
          <motion.div
            className="relative h-[175px] w-[280px] overflow-hidden rounded-md bg-[#16161a] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
            style={{ x: previewX, y: "-50%", rotate: rot }}
            animate={{ scale: hover === null ? 0 : 1, opacity: hover === null ? 0 : 1 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {hover !== null && (
                <motion.div
                  key={hover}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                >
                  {rows[hover].image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={rows[hover].image} alt="" className="h-full w-full object-cover object-top" />
                  ) : (
                    <div className="ch-dark flex h-full flex-col justify-between p-5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Paper replication</span>
                      <span className="font-display text-6xl leading-none text-accent">12.04%</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em]">MRR vs 12.45% reported</span>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
