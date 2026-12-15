"use client"

import { useEffect, useRef, useState } from "react"
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { links, person } from "@/lib/content"
import { EASE_OUT, scrollToId, useView } from "./kit"

/** Colour cut-out over a duotone copy; a pointer-following circle reveals the colour (flashlight reveal). */
function Portrait({ active, heroRef }: { active: boolean; heroRef: React.RefObject<HTMLElement | null> }) {
  const [fallback, setFallback] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const x = useSpring(useMotionValue(-400), { stiffness: 300, damping: 30 })
  const y = useSpring(useMotionValue(-400), { stiffness: 300, damping: 30 })
  const r = useMotionValue(0)
  const mask = useMotionTemplate`radial-gradient(circle ${r}px at ${x}px ${y}px, #000 60%, transparent 100%)`

  useEffect(() => {
    const el = img.current
    if (el && el.complete && el.naturalWidth === 0) setFallback(true)
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!active || !hero) return
    let radius: ReturnType<typeof animate> | null = null
    const grow = (to: number) => {
      radius?.stop()
      radius = animate(r, to, { duration: 0.4, ease: [0.22, 1, 0.36, 1] })
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const b = wrap.current?.getBoundingClientRect()
      if (!b) return
      x.set(e.clientX - b.left)
      y.set(e.clientY - b.top)
    }
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      move(e)
      x.jump(e.clientX - (wrap.current?.getBoundingClientRect().left ?? 0))
      y.jump(e.clientY - (wrap.current?.getBoundingClientRect().top ?? 0))
      grow(160)
    }
    const leave = () => grow(0)
    hero.addEventListener("pointerenter", enter)
    hero.addEventListener("pointermove", move, { passive: true })
    hero.addEventListener("pointerleave", leave)
    return () => {
      radius?.stop()
      hero.removeEventListener("pointerenter", enter)
      hero.removeEventListener("pointermove", move)
      hero.removeEventListener("pointerleave", leave)
    }
  }, [active, heroRef, r, x, y])

  const size = "block h-[min(46svh,540px)] w-auto max-w-[94vw] select-none object-contain object-bottom sm:h-[min(70svh,640px)]"

  if (fallback) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/me.jpg"
        alt="Portrait of Mohit Kumar"
        draggable={false}
        className={size}
        style={{
          aspectRatio: "1",
          maskImage: "radial-gradient(closest-side, #000 58%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(closest-side, #000 58%, transparent 100%)",
        }}
      />
    )
  }

  return (
    <div ref={wrap} className="relative isolate">
      {/* base: duotone (grey + accent tint clipped to the cut-out alpha) */}
      <div className="flash-base" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/me-cut.png"
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-contain object-bottom"
          style={{ filter: "grayscale(1) contrast(1.1)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "var(--accent)",
            mixBlendMode: "color",
            maskImage: "url(/me-cut.png)",
            WebkitMaskImage: "url(/me-cut.png)",
            maskSize: "contain", maskPosition: "bottom",
            WebkitMaskSize: "contain", WebkitMaskPosition: "bottom",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        />
      </div>
      {/* top: colour, revealed through the spotlight */}
      <motion.img
        ref={img}
        src="/me-cut.png"
        onError={() => setFallback(true)}
        alt="Portrait of Mohit Kumar"
        draggable={false}
        className={`${size} flash-top relative`}
        style={active ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
      />
    </div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const { ready } = useView()
  const ref = useRef<HTMLElement>(null)
  const title = useRef<HTMLSpanElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const textY = useTransform(scrollYProgress, [0, 1], ["0vh", "-8vh"])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // measured fit: scale the title so the line spans the viewport minus 24px gutters
  useEffect(() => {
    const el = title.current
    const host = ref.current
    if (!el || !host) return
    const fit = () => {
      el.style.fontSize = "100px"
      const w = el.getBoundingClientRect().width
      if (w > 0) el.style.fontSize = `${((host.clientWidth - 56) / w) * 100}px`
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(host)
    return () => ro.disconnect()
  }, [])

  const show = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: ready || reduce ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1.1, delay, ease: EASE_OUT },
  })

  const corner = "font-mono text-[11px] uppercase leading-[1.7] tracking-[0.14em] text-muted"

  return (
    <section
      ref={ref}
      id="top"
      data-sun="#E8452C" data-acc="#121212"
      className="ch-dark relative h-[100svh] min-h-[620px] overflow-hidden"
    >
      {/* faint 12-column grid, desktop only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden px-12 lg:block">
        <div className="mx-auto grid h-full max-w-[1800px] grid-cols-12 border-r border-[rgb(241_238_232/0.04)]">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="border-l border-[rgb(241_238_232/0.04)]" />
          ))}
        </div>
      </div>

      {/* 1. title, behind the subject */}
      <motion.div
        className="absolute inset-x-0 top-[30svh] z-0 flex justify-center sm:top-[19svh]"
        style={{ y: reduce ? 0 : textY, opacity: fade }}
        initial={reduce ? false : { opacity: 0 }}
        animate={ready || reduce ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2, ease: EASE_OUT }}
      >
        <h1
          aria-label={person.name}
          className="font-display uppercase leading-[0.9] tracking-[-0.02em] whitespace-nowrap"
        >
          <span ref={title} aria-hidden="true" className="inline-block" style={{ fontSize: "clamp(4.5rem, 17.5vw, 17rem)" }}>
            Mohit <span className="italic text-accent">Kumar</span>
          </span>
        </h1>
      </motion.div>

      {/* 2. portrait, in front */}
      <motion.div
        className="absolute inset-x-0 bottom-[184px] z-10 flex justify-center sm:bottom-0"
        style={{ scale: reduce ? 1 : scale, transformOrigin: "50% 100%" }}
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 60 }}
          animate={ready || reduce ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.15 }}
        >
          <Portrait active={!reduce} heroRef={ref} />
        </motion.div>
      </motion.div>

      {/* bottom fade so the pills read on phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[var(--bg)] to-transparent sm:hidden"
      />

      {/* 3. corner blocks */}
      <motion.div className="pointer-events-none absolute inset-0 z-20" style={{ opacity: fade }} suppressHydrationWarning>
        <div className="mx-auto flex h-full max-w-[1800px] flex-col justify-between px-6 pb-6 pt-[104px] sm:pb-8 sm:pt-[104px] lg:px-12">
          <div className="flex items-start justify-between gap-6">
            <motion.div {...show(0.5)} className={`${corner} border-t border-[var(--line)] pt-3`}>
              <p className="hidden sm:block">{person.roles[0]}</p>
              <p>{person.location}</p>
            </motion.div>
            <motion.p {...show(0.6)} className={`${corner} whitespace-nowrap border-t border-[var(--line)] pt-3 text-right text-[10px] sm:mt-[28px] sm:text-[11px]`}>
              Open to internships · 2027
            </motion.p>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <motion.p {...show(0.9)} className={`${corner} max-w-[34ch] border-t border-[var(--line)] pt-3 sm:max-w-[40ch] sm:border-b sm:pb-3`}>
              Backend + LLM engineer. B.Tech CSE @ IIIT Dharwad, BS Data Science @ IIT Madras.
            </motion.p>
            <motion.div {...show(1.0)} className="pointer-events-auto flex gap-2 sm:gap-3">
              <button
                type="button"
                data-cursor="hover"
                onClick={() => scrollToId("work")}
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--line)] px-5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              >
                Work ↓
              </button>
              <a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--line)] px-5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              >
                Resume ↗
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
