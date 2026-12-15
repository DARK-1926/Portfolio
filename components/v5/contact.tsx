"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { links, person, profiles } from "@/lib/content"
import { EASE_OUT, Label, Magnetic, Roll, RollLink, scrollToId } from "./kit"

function EmailLine() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {}
  }
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <a href={`mailto:${links.email}`} data-cursor="Open" className="roll-host inline-block font-mono text-[14px] tracking-[0.02em]">
        <Roll>{links.email}</Roll>
      </a>
      <button
        type="button"
        onClick={copy}
        data-cursor="hover"
        aria-label={copied ? "Email copied" : "Copy email address"}
        className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-[var(--ink)]"
      >
        {copied ? <span className="text-accent">Copied</span> : "Copy"}
      </button>
    </div>
  )
}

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

export function Contact() {
  const line = (children: React.ReactNode, i: number) => (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        className="flex items-center gap-[0.18em]"
        initial={{ y: "110%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.2, ease: EASE_OUT, delay: i * 0.1 }}
      >
        {children}
      </motion.span>
    </span>
  )
  return (
    <section id="contact" data-sun="#121212" data-acc="#F5CF57" className="ch-dark relative overflow-hidden px-5 pb-8 pt-[clamp(0.5rem,1vw,1rem)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1800px]">
        <Label>(07) Contact</Label>
        <div className="relative mt-8">
          <h2 className="font-display text-[clamp(3.6rem,13.5vw,15rem)] leading-[0.86] tracking-[-0.02em]">
            {line(
              <>
                Let&rsquo;s{" "}
                <span
                  className="relative -mt-[0.02em] inline-block h-[0.62em] w-[1.1em] shrink-0 overflow-hidden rounded-full bg-[#1b1b20] align-middle"
                  aria-hidden="true"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/me.jpg" alt="" className="h-full w-full object-cover" />
                </span>
                <span className="italic text-accent">work</span>
              </>,
              0,
            )}
            {line("together", 1)}
          </h2>

          <div className="mt-10 flex justify-end lg:absolute lg:bottom-4 lg:right-[4%] lg:mt-0">
            <Magnetic strength={0.3}>
              <a
                href={`mailto:${links.email}`}
                data-cursor="hover"
                className="group relative grid h-[148px] w-[148px] place-items-center overflow-hidden rounded-full bg-accent text-[#0e0e10] sm:h-[190px] sm:w-[190px]"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-[#f1eee8] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-y-0" />
                <span className="relative text-center font-mono text-[11px] uppercase leading-[1.5] tracking-[0.16em]">
                  Get in touch
                  <br />
                  <span aria-hidden="true" className="font-display text-3xl normal-case leading-none tracking-normal">
                    ↗
                  </span>
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-[clamp(4rem,9vw,8rem)] grid gap-12 border-t border-[var(--line)] pt-10 md:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <Label>Say hello</Label>
            <div className="flex flex-col gap-2 font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.05]">
              <RollLink href={links.linkedin}>LinkedIn</RollLink>
              <RollLink href={links.github}>GitHub</RollLink>
              <RollLink href={links.resume}>Resume (PDF) ↗</RollLink>
            </div>
            <EmailLine />
            <p className="max-w-xs text-[14px] leading-snug text-muted">
              Open to internships for 2027. LinkedIn is the fastest way to reach me.
            </p>
          </div>
          <div>
            <Label className="mb-4">Coding profiles</Label>
            <ul className="border-t border-[var(--line)]">
              {profiles.map((p) => (
                <li key={p.site} className="border-b border-[var(--line)]">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="roll-host flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <span className="font-display text-2xl leading-none">
                      <Roll>{p.site}</Roll>
                    </span>
                    <span className="flex gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      <span className="hidden sm:inline">{p.handle}</span>
                      <span className="text-accent">{p.stat}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span>
            {person.location} · <Clock />
          </span>
          <span>&copy; {new Date().getFullYear()} {person.name}</span>
          <button type="button" onClick={() => scrollToId("top")} data-cursor="hover" className="roll-host uppercase tracking-[0.16em]">
            <Roll>Back to top ↑</Roll>
          </button>
        </footer>
      </div>
    </section>
  )
}
