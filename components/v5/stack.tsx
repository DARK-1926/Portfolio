"use client"

import type { CSSProperties } from "react"
import { motion } from "framer-motion"
import {
  siC,
  siCplusplus,
  siCelery,
  siDjango,
  siDocker,
  siFastapi,
  siFlask,
  siGnubash,
  siGo,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPandas,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siRedis,
  siScikitlearn,
  siThreedotjs,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons"
import { skills } from "@/lib/content"
import { EASE_OUT, Label, MaskLines } from "./kit"

// Logos from simple-icons, keyed by the skill name in lib/content.ts.
// Skills without a logo render as a small mono text chip.
const icons: Record<string, SimpleIcon> = {
  Python: siPython,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Go: siGo,
  C: siC,
  "C++": siCplusplus,
  Bash: siGnubash,
  "scikit-learn": siScikitlearn,
  Pandas: siPandas,
  FastAPI: siFastapi,
  Django: siDjango,
  Flask: siFlask,
  Celery: siCelery,
  Redis: siRedis,
  PostgreSQL: siPostgresql,
  "Next.js": siNextdotjs,
  React: siReact,
  "Node.js": siNodedotjs,
  "three.js": siThreedotjs,
  Docker: siDocker,
  Prisma: siPrisma,
  Vercel: siVercel,
}

// Brand colour on hover. Pure black brands fall back to the section accent.
function brandOf(icon: SimpleIcon) {
  return icon.hex === "000000" ? "var(--accent)" : `#${icon.hex}`
}

const css = `
.stack-mask{
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);
          mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);
}
.stack-track{will-change:transform}
.stack-row:hover .stack-track{animation-play-state:paused}
@keyframes stack-left{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
@keyframes stack-right{from{transform:translate3d(-50%,0,0)}to{transform:translate3d(0,0,0)}}
.stack-chip{
  display:inline-flex;align-items:center;gap:0.6rem;white-space:nowrap;
  border:1px solid var(--line);border-radius:999px;padding:0.7rem 1.15rem;
  font-size:15px;line-height:1;color:var(--ink);background:var(--bg);
  transition:transform .6s var(--ease-out),color .35s ease,border-color .35s ease;
}
.stack-chip:hover{transform:translateY(-3px);color:var(--brand);border-color:var(--brand)}
.stack-chip svg{flex:none;width:20px;height:20px;fill:currentColor}
.stack-chip--text{font-family:var(--font-mono);font-size:12px;letter-spacing:.04em;border-style:dashed;color:var(--muted)}
.stack-chip--text:hover{color:var(--ink);border-color:var(--ink)}
@media (prefers-reduced-motion: reduce){
  .stack-track{animation:none !important}
  .stack-mask{overflow-x:auto}
}
`

function Chip({ name }: { name: string }) {
  const icon = icons[name]
  if (!icon) {
    return <span className="stack-chip stack-chip--text">{name}</span>
  }
  return (
    <span className="stack-chip" style={{ "--brand": brandOf(icon) } as CSSProperties}>
      <svg role="img" viewBox="0 0 24 24" aria-hidden="true">
        <path d={icon.path} />
      </svg>
      {name}
    </span>
  )
}

export function Stack() {
  const groups = Object.entries(skills)
  return (
    <section id="stack" data-sun="#F3EEE4" data-acc="#E8452C" className="ch-paper overflow-hidden pt-[clamp(2rem,5vw,4rem)] pb-[clamp(4rem,9vw,8rem)]">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <Label>(06) Tech stack</Label>
        <MaskLines
          lines={["Tools I", <i key="s" className="text-accent">ship with</i>]}
          className="mb-14 mt-4 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]"
        />
        <div>
          {groups.map(([group, items], i) => {
            const reverse = i % 2 === 1
            const duration = 40 + i * 6
            return (
              <motion.div
                key={group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.08 }}
                className="stack-row grid min-w-0 gap-6 border-t border-[var(--line)] py-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:items-center lg:gap-10"
              >
                <div className="flex items-baseline justify-between gap-4 lg:block">
                  <h3 className="font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.92]">{group}</h3>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-muted lg:mt-4 lg:block">
                    {String(items.length).padStart(2, "0")} tools
                  </span>
                </div>
                <div className="stack-mask min-w-0 overflow-hidden">
                  <div
                    className="stack-track flex w-max"
                    style={{ animation: `${reverse ? "stack-right" : "stack-left"} ${duration}s linear infinite` }}
                  >
                    {[0, 1].map((copy) => (
                      <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3 pr-3">
                        {items.map((item) => (
                          <li key={item}>
                            <Chip name={item} />
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
