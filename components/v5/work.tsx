"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { alsoBuilt, featured } from "@/lib/content";
import { CaseStudy, type CaseItem } from "./case-study";
import { Display, EASE_OUT, Float, Label, ptr, tilt, useReduce } from "./kit";
import { Draw } from "./extras";

const mh = alsoBuilt.find((a) => a.title === "DevRhythm")!;
const devrhythm: CaseItem = {
  title: "DevRhythm",
  image: mh.image!,
  year: 2026,
  context: "Live project · full stack",
  problem: mh.line,
  built: mh.line,
  metrics: [{ value: "3D", label: "motion dashboard for practice, contests and career pipeline" }],
  stack: [],
  repo: "https://github.com/DARK-1926/temp",
  live: mh.url,
};
export const caseItems: CaseItem[] = [
  ...featured.map((f) => ({ ...f, image: f.image! })),
  devrhythm,
];

const ch = (i: number) => `CH ${String(i + 1).padStart(2, "0")}`;

/** One CRT: bezel, curved glass, dark until you point at it, then it powers on with a flicker. */
function Tv({ c, i, ears, onOpen, onHover }: { c: CaseItem; i: number; ears?: boolean; onOpen: (i: number) => void; onHover: (i: number) => void }) {
  const reduce = useReduce();
  return (
    <motion.li
      className="relative"
      initial={reduce ? false : { opacity: 0, y: 60, rotate: tilt(i, 1.6) * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt(i, 0.7) }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 80, damping: 15, delay: (i % 3) * 0.1 }}
    >
      {ears && (
        <svg aria-hidden="true" viewBox="0 0 100 40" className="pointer-events-none absolute -top-[26px] left-1/2 hidden h-[34px] w-[88px] -translate-x-1/2 sm:block">
          <path d="M50 40 L16 3 M50 40 L84 6" stroke="#1d1d20" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="16" cy="3" r="3.4" fill="#F5CF57" />
          <circle cx="84" cy="6" r="3.4" fill="#E8452C" />
        </svg>
      )}
      <button
        type="button"
        onClick={() => onOpen(i)}
        onPointerEnter={() => onHover(i)}
        onFocus={() => onHover(i)}
        aria-label={`Open ${c.title} case study`}
        className="crt group relative block w-full rounded-[26px/22px] border-[3px] border-white/90 bg-gradient-to-b from-[#2a2a2e] to-[#141416] p-[9px] shadow-[0_26px_44px_-18px_rgb(0_0_0/0.75),inset_0_1px_0_rgb(255_255_255/0.12)] transition-transform duration-500 [transition-timing-function:var(--ease-out)] hover:-translate-y-2 hover:scale-[1.04] focus-visible:-translate-y-2"
      >
        <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px/15px] bg-black shadow-[inset_0_0_26px_rgb(0_0_0/0.9)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.image} alt="" loading="lazy" draggable={false} className="crt-screen absolute inset-0 h-full w-full object-cover object-left-top" />
          <span aria-hidden="true" className="crt-dim pointer-events-none absolute inset-0 bg-[#06100c]" />
          <span aria-hidden="true" className="crt-static pointer-events-none absolute -inset-[15%]" />
          <span aria-hidden="true" className="crt-ch pointer-events-none absolute right-2.5 top-2 font-mono text-[11px] font-bold tracking-[0.1em] text-[#7dff9c]">{ch(i)}</span>
          <span aria-hidden="true" className="crt-lines pointer-events-none absolute inset-0" />
          <span aria-hidden="true" className="crt-beam pointer-events-none absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-white" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(ellipse_at_30%_15%,rgb(255_255_255/0.2),transparent_55%)] shadow-[inset_0_0_30px_rgb(0_0_0/0.65)]" />
        </span>
        <span className="mt-[7px] flex items-center justify-between px-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white/60">
          <span>{ch(i)}</span>
          <span aria-hidden="true" className="flex gap-1">
            <i className="h-2 w-2 rounded-full bg-white/25" />
            <i className="crt-led h-2 w-2 rounded-full bg-[#F5CF57]" />
          </span>
        </span>
      </button>
      <p className="mt-3 text-[13px] leading-snug sm:hidden">
        <span className="block font-bold">{c.title}</span>
        <span className="font-mono text-[11px] text-butter">{c.metrics[0]?.value}</span>
      </p>
    </motion.li>
  );
}

export function Work() {
  const reduce = useReduce();
  const [open, setOpen] = useState<number | null>(null);
  const [hot, setHot] = useState(0);
  const close = useCallback(() => setOpen(null), []);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const wm = useTransform(scrollYProgress, [0, 1], ["8%", "-14%"]);
  const tx = useSpring(useTransform(ptr.x, [-1, 1], [-10, 10]), { stiffness: 50, damping: 16 });
  const ty = useSpring(useTransform(ptr.y, [-1, 1], [-8, 8]), { stiffness: 50, damping: 16 });
  const rows = [caseItems.slice(0, 2), caseItems.slice(2)];
  const m = caseItems[hot].metrics[0];
  let k = 0;
  return (
    <section ref={ref} id="work" data-sun="#11392C" data-acc="#F5CF57" className="relative isolate overflow-hidden px-4 pb-[clamp(7rem,12vw,11rem)] pt-[clamp(6rem,12vw,10rem)] sm:px-8 lg:px-12">
      <ol className="sr-only" aria-label="Selected projects">
        {caseItems.map((c) => (
          <li key={c.title}>
            <h3>{c.title}</h3>
            <p>{c.problem}</p>
            {c.repo && <a href={c.repo}>Repository</a>}
            {c.live && <a href={c.live}>Live</a>}
          </li>
        ))}
      </ol>

      {/* background layer: giant outlined word that slides against the scroll */}
      <motion.p
        aria-hidden="true"
        className="disp pointer-events-none absolute left-0 top-[34%] -z-10 select-none whitespace-nowrap text-[28vw] text-transparent [-webkit-text-stroke:2px_rgb(245_207_87/0.2)]"
        style={reduce ? { x: 0 } : { x: wm }}
      >
        CH CH CH CH
      </motion.p>
      <Float shape="star" color="#F5CF57" size={96} className="left-[36%] top-[9%] hidden md:block" depth={1.8} rot={-10} rise={110} />
      <Float shape="blob" color="#E8452C" size={84} className="right-[5%] top-[30%]" depth={1.4} rot={14} delay={0.2} rise={90} />
      <Float shape="chip" color="#F3EEE4" text="Tune in" className="left-[4%] top-[58%] hidden md:block" depth={2} rot={-7} delay={0.3} rise={70} front />
      <Float shape="ring" color="#F5CF57" size={74} className="right-[8%] bottom-[8%] hidden md:block" depth={2.4} rot={0} delay={0.4} rise={120} front />
      <Float shape="dot" color="#E8452C" size={40} className="left-[10%] bottom-[6%]" depth={2.6} rot={0} delay={0.5} rise={60} front />

      <div className="mx-auto max-w-[1500px]">
        <div className="flex items-end justify-between gap-6 border-b-[3px] border-[color:var(--line)] pb-6">
          <div>
            <Label>(02) Selected work</Label>
            <div className="mt-4">
              <Display lines={["Pick a", "channel"]} max="clamp(3.2rem,9vw,9rem)" fill="/work/jobmatch.jpg" />
            </div>
            <p className="mt-3 -rotate-2 font-hand text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none text-[#F5CF57]"><Draw kind="underline" color="#F5CF57">the ones I&rsquo;m proudest of</Draw> &darr;</p>
          </div>
          <Label className="hidden shrink-0 pb-2 sm:block">{caseItems.length} projects · point to power on, click to tune in</Label>
        </div>

        {/* desktop: a pyramid of sets, two over three, tilting gently with the cursor */}
        <motion.div className="relative mx-auto mt-24 hidden max-w-[1120px] sm:block" style={reduce ? { x: 0, y: 0 } : { x: tx, y: ty }}>
          {rows.map((row, r) => (
            <ul key={r} className={`relative mx-auto grid gap-5 ${r === 0 ? "mb-8 max-w-[740px] grid-cols-2" : "grid-cols-3"}`}>
              {row.map((c) => {
                const i = k++;
                return <Tv key={c.title} c={c} i={i} ears={r === 0} onOpen={setOpen} onHover={setHot} />;
              })}
            </ul>
          ))}
        </motion.div>
        <div aria-live="polite" className="mx-auto mt-12 hidden min-h-[110px] max-w-[1120px] text-center sm:block">
          <Label>
            {ch(hot)} · {caseItems[hot].context}
          </Label>
          <p className="disp mt-3 text-[clamp(2rem,3.6vw,3.4rem)] [font-variation-settings:'wdth'_80]">{caseItems[hot].title}</p>
          {m && (
            <p className="mt-2 text-[14px] opacity-85">
              <b className="font-mono font-bold text-butter">{m.value}</b> {m.label}
            </p>
          )}
        </div>

        {/* phone: 2-up grid */}
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-9 sm:hidden">
          {caseItems.map((c, i) => (
            <Tv key={c.title} c={c} i={i} onOpen={setOpen} onHover={setHot} />
          ))}
        </ul>
      </div>
      <CaseStudy items={caseItems} index={open} onClose={close} onNav={setOpen} />
    </section>
  );
}
