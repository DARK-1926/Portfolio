"use client"
import { Sketch, SKETCH } from "./ink"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { links, person, profiles, skills } from "@/lib/content"
import { Laptop3D } from "./laptop"
import { FitLines, Label, Roll, scrollToId, tilt, useMedia, useReduce, Float } from "./kit"

function Clock() {
  const [t, setT] = useState("")
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date()))
    f()
    const id = setInterval(f, 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {t || "--:--:--"} IST
    </span>
  )
}

function Big({
  href,
  external = true,
  tone,
  label,
  word,
  sub,
  i,
  children,
}: {
  href: string
  external?: boolean
  tone: string
  label: string
  word: string
  sub?: string
  i: number
  children?: React.ReactNode
}) {
  const reduce = useReduce()
  const r = tilt(i, 0.7)
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 50, rotate: r * 4, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotate: r, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 180, damping: 18, delay: i * 0.08 }}
      whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
    >
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`sticker flex h-[158px] flex-col justify-between rounded-[22px] p-4 sm:h-[190px] sm:p-6 ${tone}`}
      >
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em]">{label}</span>
        <span>
          <span className="disp block text-[clamp(1.7rem,2.9vw,2.9rem)] [font-variation-settings:'wdth'_84]">
            {word} <span aria-hidden="true">↗</span>
          </span>
          {sub && <span className="mt-1 block break-all font-mono text-[11px] font-medium tracking-[0.02em] sm:text-[12.5px]">{sub}</span>}
        </span>
      </a>
      {children}
    </motion.div>
  )
}


const CREDITS: [string, string[]][] = [
  ["Directed by", ["Mohit Kumar"]],
  ["Backend", skills.Backend.slice(0, 6)],
  ["AI + retrieval", ["RAG", "pgvector", "Tool-calling agents", "Embeddings", "nDCG evaluation"]],
  ["Languages", skills.Languages.slice(0, 7)],
  ["Web + tools", ["Next.js", "React", "Docker", "Playwright", "three.js"]],
  ["Filmed on location at", ["IIIT Dharwad", "IIT Madras", "Samsung India, Chennai"]],
  ["Starring", ["Every sticker on this page"]],
]

/** End credits: the skills list rolls up slowly, scrubbed by scroll, then the page lands on LET'S BUILD. */
function Credits() {
  const reduce = useReduce()
  const phone = useMedia("(max-width: 767px)")
  const wrap = useRef<HTMLDivElement>(null)
  const roll = useRef<HTMLDivElement>(null)
  const [m, setM] = useState({ vh: 900, h: 1600 })
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] })
  useLayoutEffect(() => {
    const f = () => setM({ vh: window.innerHeight, h: roll.current?.offsetHeight ?? 1600 })
    f()
    window.addEventListener("resize", f)
    document.fonts?.ready.then(f)
    return () => window.removeEventListener("resize", f)
  }, [])
  const y = useTransform(scrollYProgress, [0, 1], [m.vh * 0.75, m.vh * 0.62 - m.h])
  const body = (
    <div ref={roll} className="mx-auto w-full max-w-[56rem] space-y-[clamp(2.5rem,6vh,4.5rem)] px-6 text-center">
      {CREDITS.map(([k, v]) => (
        <div key={k}>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] opacity-70">{k}</p>
          <p className="disp mt-3 text-[clamp(1.5rem,3.2vw,2.8rem)] leading-[1.05] [font-variation-settings:'wdth'_78]">{v.join("  ·  ")}</p>
        </div>
      ))}
    </div>
  )
  if (reduce) return <div className="py-24" aria-hidden="true">{body}</div>
  return (
    <div ref={wrap} aria-hidden="true" className="relative" style={{ height: (m.h + m.vh * 0.13) * (phone ? 1.1 : 1.25) + m.vh }}>
      <div
        className="sticky top-0 h-[100svh] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0,#000_18%,#000_80%,transparent_100%)]"
      >
        <motion.div style={{ y }} className="absolute inset-x-0 top-0 will-change-transform">
          {body}
        </motion.div>
      </div>
    </div>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const narrow = useMedia("(max-width: 767px)")
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {}
  }
  return (
    <section id="contact" data-sun="#121212" data-acc="#F5CF57" className="relative overflow-x-clip">
      <Sketch d={SKETCH.c} color="#F5CF57" className="top-[clamp(1.5rem,4vw,3.5rem)]" />
      <Float shape="star" color="#F5CF57" size={100} className="right-[6%] top-[22%] hidden md:block" depth={1.8} rot={12} rise={100} />
      <Float shape="blob" color="#E8452C" size={80} className="left-[3%] top-[58%]" depth={1.4} rot={-10} delay={0.2} rise={80} />
      <Float shape="ring" color="#F3EEE4" size={60} className="right-[14%] bottom-[10%]" depth={2.4} rot={0} delay={0.3} rise={90} front />
      <Credits />
      <div className="mx-auto max-w-[1800px] px-4 pb-8 pt-[clamp(5rem,10vw,9rem)] sm:px-8 lg:px-12">
        <Label>(07) Contact</Label>
        <div className="mt-6">
          <FitLines
            as="h2"
            lines={narrow ? ["Let’s", "build"] : ["Let’s build"]}
            className="text-[color:var(--fg)]"
            heightBudget={() => (narrow ? 330 : 270)}
          />
        </div>
        <p className="mt-6 -rotate-1 font-hand text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.05] text-[#F5CF57]">got an idea? let&rsquo;s make it real.</p>
        <p className="mt-6 max-w-md text-[17.5px] leading-snug">
          Open to internships for 2027. Email or LinkedIn both work; LinkedIn is usually the fastest.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          <Big i={0} href={`mailto:${links.email}`} external={false} tone="bg-tomato text-vinyl" label="Email" word="Say hi" sub={links.email}>
            <button
              type="button"
              onClick={copy}
              aria-label={copied ? "Email copied" : "Copy email address"}
              className="absolute -right-2 -top-3 z-10 inline-flex h-11 items-center rounded-full border-[3px] border-white bg-vinyl px-4 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-cream shadow-[0_6px_12px_-6px_rgb(0_0_0/0.6)] transition-transform duration-300 [transition-timing-function:var(--ease-out)] hover:-rotate-3 hover:scale-105"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </Big>
          <Big i={1} href={links.linkedin} tone="bg-butter text-vinyl" label="LinkedIn" word="Message me" />
          <Big i={2} href={links.github} tone="bg-cream text-vinyl" label="GitHub" word="Read code" />
          <Big i={3} href={links.resume} tone="bg-forest text-cream" label="Resume · PDF" word="Resume" />
        </div>

        <Laptop3D />

        <div className="mt-[clamp(4.5rem,9vw,8rem)]">
          <Label className="mb-4">Coding profiles</Label>
          <ul className="border-t-2 border-[color:var(--line)]">
            {profiles.map((p) => (
              <li key={p.site} className="border-b-2 border-[color:var(--line)]">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="roll-host flex min-h-14 items-baseline justify-between gap-4 py-4 transition-transform duration-500 [transition-timing-function:var(--ease-out)] hover:translate-x-2"
                >
                  <span className="disp text-[clamp(1.7rem,3vw,2.8rem)] [font-variation-settings:'wdth'_82]">
                    <Roll>{p.site}</Roll>
                  </span>
                  <span className="flex gap-6 font-mono text-[11px] font-medium uppercase tracking-[0.1em]">
                    <span className="hidden text-muted sm:inline">{p.handle}</span>
                    <span className="text-[color:var(--accent)]">{p.stat}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em]">
          <span>
            {person.location} · <Clock />
          </span>
          <span>&copy; {new Date().getFullYear()} {person.name}</span>
          <button type="button" onClick={() => scrollToId("top")} className="roll-host inline-flex min-h-11 items-center uppercase tracking-[0.12em]">
            <Roll>Back to top ↑</Roll>
          </button>
        </footer>
      </div>
    </section>
  )
}
