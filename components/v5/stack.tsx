"use client"
import { Sketch, SKETCH } from "./ink"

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
import { Mat } from "./extras"
import { Display, Label, tilt, Float } from "./kit"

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

const lum = (hex: string) => {
  const c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}

// Round vinyl sticker: white disc with the logo in its brand colour. Very light brands (JavaScript yellow) go on an ink disc.
function Disc({ name, icon, i }: { name: string; icon: SimpleIcon; i: number }) {
  const light = lum(icon.hex) > 0.4
  const brand = icon.hex === "000000" ? "#121212" : `#${icon.hex}`
  const r = tilt(i + name.length, 2.4)
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.55, rotate: r * 4 }}
      whileInView={{ opacity: 1, scale: 1, rotate: r }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 300, damping: 16, delay: (i % 8) * 0.04 }}
      whileHover={{ y: -8, rotate: 0, scale: 1.07 }}
      className="flex w-[84px] flex-col items-center gap-2.5 sm:w-[100px]"
    >
      <span
        className={`sticker grid h-[84px] w-[84px] place-items-center rounded-full sm:h-[100px] sm:w-[100px] ${light ? "bg-vinyl" : "bg-white"}`}
        style={{ borderWidth: 4, borderColor: light ? "#fff" : "#fff" }}
      >
        <svg role="img" viewBox="0 0 24 24" aria-hidden="true" className="h-[42%] w-[42%]" style={{ fill: brand }}>
          <path d={icon.path} />
        </svg>
      </span>
      <span className="text-center font-mono text-[10.5px] font-medium uppercase leading-tight tracking-[0.06em]">{name}</span>
    </motion.li>
  )
}

function TextSticker({ name, i }: { name: string; i: number }) {
  const r = tilt(i + name.length, 1.6)
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.6, rotate: r * 4 }}
      whileInView={{ opacity: 1, scale: 1, rotate: r }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 300, damping: 16, delay: (i % 8) * 0.04 }}
      whileHover={{ y: -6, rotate: 0, scale: 1.06 }}
      className="sticker rounded-full bg-white px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-vinyl"
    >
      {name}
    </motion.li>
  )
}

export function Stack() {
  const groups = Object.entries(skills)
  return (
    <section id="stack" data-sun="#F3EEE4" data-acc="#E8452C" className="relative isolate overflow-hidden px-4 pb-[clamp(7rem,14vw,12rem)] pt-[clamp(7rem,14vw,12rem)] sm:px-8 lg:px-12">
      <Sketch d={SKETCH.a} color="#1F3FBF" className="top-[clamp(1.5rem,4vw,3.5rem)]" />
      <Mat />
      <Float shape="star" color="#F5CF57" size={88} className="right-[4%] top-[5%] hidden md:block" depth={1.8} rot={10} rise={100} />
      <Float shape="blob" color="#11392C" size={76} className="left-[2%] top-[40%] hidden md:block" depth={1.4} rot={-8} delay={0.2} rise={90} />
      <Float shape="dot" color="#E8452C" size={46} className="right-[6%] bottom-[8%]" depth={2.6} rot={0} delay={0.3} rise={70} front />
      <div className="mx-auto max-w-[1500px]">
        <Label>(06) Tech stack</Label>
        <div className="mb-14 mt-5">
          <Display lines={["Tools I", "ship with"]} max="clamp(3.2rem,9.4vw,9.4rem)" />
        </div>
        <div>
          {groups.map(([group, items], gi) => {
            const withIcon = items.filter((it) => icons[it])
            const without = items.filter((it) => !icons[it])
            return (
              <div key={group} className="grid min-w-0 gap-8 border-t-[3px] border-vinyl py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-12">
                <div className="flex items-baseline justify-between gap-4 lg:block">
                  <h3 className="disp text-[clamp(2.4rem,4.4vw,4.4rem)] [font-variation-settings:'wdth'_80]">{group}</h3>
                  <span className="font-mono text-[11px] font-medium tracking-[0.14em] lg:mt-4 lg:block">
                    {String(items.length).padStart(2, "0")} tools
                  </span>
                </div>
                <ul className="flex flex-wrap items-start gap-x-4 gap-y-6 sm:gap-x-6">
                  {withIcon.map((it, k) => (
                    <Disc key={it} name={it} icon={icons[it]} i={k + gi} />
                  ))}
                  {without.map((it, k) => (
                    <TextSticker key={it} name={it} i={k + gi} />
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
