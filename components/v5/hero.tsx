"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { links, person } from "@/lib/content"
import { EASE_OUT, MaskLines, Magnetic, RollLink, VelocityMarquee, scrollToId, useView } from "./kit"

function Portrait() {
  const [fallback, setFallback] = useState(false)
  const img = useRef<HTMLImageElement>(null)
  useEffect(() => {
    const el = img.current
    if (el && el.complete && el.naturalWidth === 0) setFallback(true)
  }, [])
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={img}
      src={fallback ? "/me.jpg" : "/me-cut.png"}
      onError={() => setFallback(true)}
      alt="Portrait of Mohit Kumar"
      draggable={false}
      className="block h-[min(66svh,540px)] max-w-[94vw] w-auto select-none object-contain object-bottom"
      style={
        fallback
          ? {
              aspectRatio: "1",
              maskImage: "radial-gradient(closest-side, #000 58%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(closest-side, #000 58%, transparent 100%)",
            }
          : { filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.5))" }
      }
    />
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const { ready } = useView()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const py = useTransform(scrollYProgress, [0, 1], [0, 90])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotY = useSpring(useTransform(mx, [-1, 1], [-4, 4]), { stiffness: 90, damping: 16 })
  const rotX = useSpring(useTransform(my, [-1, 1], [3, -3]), { stiffness: 90, damping: 16 })
  const tx = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 90, damping: 18 })

  useEffect(() => {
    if (reduce) return
    const mv = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener("pointermove", mv, { passive: true })
    return () => window.removeEventListener("pointermove", mv)
  }, [reduce, mx, my])

  const show = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: ready || reduce ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1.2, delay, ease: EASE_OUT },
  })

  return (
    <section
      ref={ref}
      id="top"
      data-tone="dark"
      className="ch-dark relative h-[100svh] min-h-[620px] overflow-hidden"
    >
      {/* soft vignette + glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 62%, rgb(142 162 255 / 0.13), transparent 70%), radial-gradient(120% 80% at 50% 120%, rgb(0 0 0 / 0.5), transparent 60%)",
        }}
      />

      {/* 1. marquee behind the subject */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-[28%] z-0 sm:top-[27%]"
        style={{ y: textY, opacity: fade }}
        initial={reduce ? false : { opacity: 0 }}
        animate={ready || reduce ? { opacity: 1 } : undefined}
        transition={{ duration: 1.6, ease: EASE_OUT }}
      >
        <VelocityMarquee base={-2.2} gap="0.35em" className="font-display text-[clamp(9rem,31vw,34rem)] uppercase leading-[0.82] tracking-[-0.02em]">
          <span>Mohit</span>
          <span className="text-accent italic">Kumar</span>
          <span aria-hidden="true" className="text-[0.3em] text-muted">
            ✦
          </span>
        </VelocityMarquee>
      </motion.div>
      <h1 className="sr-only">{person.name}</h1>

      {/* 2. portrait */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-10 flex justify-center [perspective:1200px]"
        style={{ scale, y: py, transformOrigin: "50% 100%" }}
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 80 }}
          animate={ready || reduce ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.5, ease: EASE_OUT, delay: 0.15 }}
        >
          <motion.div style={reduce ? undefined : { rotateY: rotY, rotateX: rotX, x: tx, transformOrigin: "50% 100%" }}>
            <Portrait />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* 3. overlay copy */}
      <motion.div className="absolute inset-0 z-20" style={{ opacity: fade }} suppressHydrationWarning>
        <div className="pointer-events-none mx-auto flex h-full max-w-[1800px] flex-col justify-between px-5 pb-6 pt-24 sm:px-8 sm:pb-9 lg:px-12">
          <div className="flex items-start justify-between gap-6">
            <div className="max-w-[17rem] sm:max-w-[22rem]">
              <MaskLines
                as="p"
                immediate
                delay={0.5}
                className="font-display text-[clamp(1.6rem,2.6vw,2.6rem)] leading-[1.02]"
                lines={["Backend + LLM", <span key="s" className="italic text-accent">engineer</span>]}
              />
              <motion.p
                {...show(0.9)}
                className="mt-4 hidden font-mono text-[11px] uppercase leading-[1.7] tracking-[0.14em] text-muted sm:block"
              >
                {person.roles[1]}
                <br />
                {person.roles[2]}
              </motion.p>
            </div>
            <motion.div {...show(0.8)} className="text-right font-mono text-[11px] uppercase leading-[1.8] tracking-[0.16em]">
              <p className="text-muted">{person.location}</p>
              <p className="mt-1 flex items-center justify-end gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Open to internships · 2027
              </p>
            </motion.div>
          </div>

          <div className="flex items-end justify-between">
            <motion.div {...show(1.1)} className="pointer-events-auto flex flex-col gap-1 font-mono text-[12px] uppercase tracking-[0.16em]">
              <RollLink href={links.github}>GitHub ↗</RollLink>
              <RollLink href={links.linkedin}>LinkedIn ↗</RollLink>
              <RollLink href={links.resume}>Resume ↗</RollLink>
            </motion.div>
            <motion.div {...show(1.2)} className="pointer-events-auto">
              <Magnetic strength={0.4}>
                <button
                  type="button"
                  data-cursor="hover"
                  onClick={() => scrollToId("work")}
                  aria-label="Scroll to selected work"
                  className="group relative grid h-[88px] w-[88px] place-items-center overflow-hidden rounded-full border border-[var(--line)] font-mono text-[10px] uppercase tracking-[0.18em] sm:h-[104px] sm:w-[104px]"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-[var(--ink)] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-y-0" />
                  <span className="relative flex flex-col items-center gap-1 transition-colors duration-300 group-hover:text-[var(--bg)]">
                    Scroll
                    <span aria-hidden="true" className="text-base leading-none">
                      ↓
                    </span>
                  </span>
                </button>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
