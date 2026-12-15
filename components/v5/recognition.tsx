"use client"

import { motion } from "framer-motion"
import { recognition, skills } from "@/lib/content"
import { CountUp, EASE_OUT, Label, MaskLines, VelocityMarquee } from "./kit"

const stack = Array.from(new Set([...skills.Languages.slice(0, 5), "FastAPI", "pgvector", "RAG", "Celery", "Redis", "Next.js", "Docker", "ROS 2", "PostgreSQL", "Playwright"]))

export function Recognition() {
  return (
    <section id="recognition" data-sun="#F5CF57" data-acc="#121212" className="ch-paper pt-[clamp(2rem,5vw,5rem)]">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <Label>(05) Recognition</Label>
        <MaskLines
          lines={["Numbers,", <i key="s" className="text-accent">not adjectives</i>]}
          className="mb-14 mt-4 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]"
        />
        <dl className="grid border-l border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {recognition.map((r, i) => (
            <motion.div
              key={r.v}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 1, ease: EASE_OUT, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden border-b border-r border-[var(--line)] p-6 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-[#16161a] transition-transform duration-700 [transition-timing-function:var(--ease-io)] group-hover:scale-y-100"
              />
              <dt className="relative font-display text-[clamp(4.6rem,8vw,8rem)] leading-[0.85] text-accent transition-colors duration-500 group-hover:text-[#8ea2ff]">
                <CountUp value={r.k} />
              </dt>
              <dd className="relative mt-6 max-w-[22rem] text-[14px] leading-snug text-muted transition-colors duration-500 group-hover:text-[#f1eee8]">{r.v}</dd>
            </motion.div>
          ))}
        </dl>
      </div>

      <div className="mt-[clamp(4rem,9vw,8rem)] border-y border-[var(--line)] py-6" aria-label={`Stack: ${stack.join(", ")}`}>
        <VelocityMarquee base={-3.2} gap="0.5em" className="font-display text-[clamp(4.5rem,13vw,13rem)] leading-[1.05]">
          {stack.map((s, i) => (
            <span key={s} className="flex items-center gap-[0.5em]">
              <span className={i % 2 ? "" : "outline-text"}>{s}</span>
              <span aria-hidden="true" className="text-[0.35em] text-accent">
                ✦
              </span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
      <div className="h-[clamp(4rem,9vw,8rem)]" />
    </section>
  )
}
