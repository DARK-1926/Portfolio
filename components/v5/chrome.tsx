"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, cancelFrame, frame, motion } from "framer-motion"
import Lenis from "lenis"
import { links, person } from "@/lib/content"
import { EASE, EASE_OUT, ModeToggle, Roll, SECTIONS, scrollToId, useView, useReduce } from "./kit"

export function SmoothScroll() {
  const reduce = useReduce()
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 })
    window.__lenis = lenis
    const tick = (d: { timestamp: number }) => lenis.raf(d.timestamp)
    frame.update(tick, true)
    return () => {
      cancelFrame(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [reduce])
  return null
}

type RGB = [number, number, number]
const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]
const lum = ([r, g, b]: RGB) => {
  const f = (v: number) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const css = (c: RGB) => `rgb(${Math.round(c[0])} ${Math.round(c[1])} ${Math.round(c[2])})`
const CREAM = hex("#f3eee4")
const INK = hex("#121212")
const smooth = (t: number) => t * t * (3 - 2 * t)

/**
 * Sunset scroll (named effect 1). Every section declares data-sun (page colour) and data-acc (accent).
 * One scroll handler blends the page colour as each section enters, and picks text colours from the
 * blended luminance, so text is always readable and sections never paint their own background.
 */
export function Sunset() {
  const reduce = useReduce()
  useEffect(() => {
    const root = document.documentElement
    let raf = 0
    let last = -1
    const update = () => {
      raf = 0
      const secs = Array.from(document.querySelectorAll<HTMLElement>("[data-sun]"))
      if (!secs.length) return
      const vh = window.innerHeight
      // The scene wipe (Cuts) fully covers the screen while a section's top crosses its hold point, so the page
      // colour switches once, underneath it, instead of being re-blended (and the whole tree re-styled) every frame.
      let pick = 0
      for (let i = 1; i < secs.length; i++) {
        const hold = reduce ? 0.69 : secs[i].id === "intro" ? 0.87 : 0.57
        if (secs[i].getBoundingClientRect().top < vh * hold) pick = i
        else break
      }
      if (pick === last) return
      last = pick
      const bg = hex(secs[pick].dataset.sun!)
      const acc = hex(secs[pick].dataset.acc ?? "#121212")
      const L = lum(bg)
      root.style.setProperty("--bg", css(bg))
      root.style.setProperty("--fg", css(L > 0.25 ? INK : CREAM))
      root.style.setProperty("--lab", css(L > 0.17 ? INK : CREAM))
      root.style.setProperty("--accent", css(acc))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    const ro = new ResizeObserver(on)
    ro.observe(document.body)
    document.fonts?.ready.then(on)
    return () => {
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [reduce])
  return null
}

export function TopBar() {
  const { ready } = useView()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }
  useEffect(() => {
    const on = () => {
      let cur = 0
      SECTIONS.forEach((s, k) => {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) cur = k
      })
      setActive(cur)
      setScrolled(window.scrollY > 60)
    }
    on()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
    }
  }, [])
  const nav = SECTIONS.slice(1)
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : undefined}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 text-[color:var(--lab)]"
    >
      <div aria-hidden="true" className={`absolute inset-0 bg-[color:var(--bg)] opacity-90 ${scrolled ? "backdrop-blur-[6px]" : ""}`} />
      <div className="relative mx-auto flex h-[68px] max-w-[1800px] items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8 lg:px-12">
        <a
          href="#top"
          onClick={go("top")}
          className="disp-fit roll-host inline-block min-h-11 content-center text-[18px] leading-none [font-variation-settings:'wdth'_78] sm:text-[26px]"
          aria-label={`${person.name}, back to top`}
        >
          <Roll>{person.name}</Roll>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
          {nav.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={go(s.id)}
              className="roll-host flex min-h-11 items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[color:var(--lab)] transition-opacity duration-300"
                style={{ opacity: active === i + 1 ? 1 : 0 }}
              />
              <Roll>{s.label}</Roll>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="roll-host hidden min-h-11 items-center font-mono text-[11px] font-medium uppercase tracking-[0.14em] sm:inline-flex"
          >
            <Roll>Resume ↗</Roll>
          </a>
          <ModeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[color:var(--lab)] lg:hidden"
          >
            <span className={`absolute h-0.5 w-4 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3.5px]"}`} />
            <span className={`absolute h-0.5 w-4 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3.5px]"}`} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Sections menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="theme-ink absolute inset-x-0 top-full px-4 pb-6 lg:hidden"
          >
            {nav.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={go(s.id)}
                className="disp block border-b border-[color:var(--line)] py-4 text-[2.6rem] [font-variation-settings:'wdth'_90]"
              >
                {s.label}
              </a>
            ))}
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="disp block py-4 text-[2.6rem] [font-variation-settings:'wdth'_90] sm:hidden"
            >
              Resume ↗
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
