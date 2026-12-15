"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { alsoBuilt, featured } from "@/lib/content";
import { CaseStudy, type CaseItem } from "./case-study";
import { AnimatePresence } from "framer-motion";
import { Display, EASE_OUT, Label, tilt, useReduce } from "./kit";

const WorkGallery = dynamic(() => import("./work-gallery"), {
  ssr: false,
  loading: () => null,
});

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

function MobileList({ onOpen }: { onOpen: (i: number) => void }) {
  return (
    <div className="px-4 pb-24 pt-[clamp(7rem,14vw,10rem)] sm:px-8">
      <Label>(02) Selected work</Label>
      <div className="mb-12 mt-5">
        <Display lines={["Selected", "work"]} max="clamp(3.4rem,15vw,8rem)" />
      </div>
      <ul className="space-y-14">
        {caseItems.map((c, i) => (
          <li key={c.title}>
            <motion.button
              type="button"
              onClick={() => onOpen(i)}
              className="block w-full text-left"
              initial={{ opacity: 0, y: 40, rotate: tilt(i, 2) }}
              whileInView={{ opacity: 1, y: 0, rotate: tilt(i, 0.5) }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image}
                alt=""
                loading="lazy"
                className="sticker aspect-[16/10] w-full rounded-[18px] object-cover object-top"
              />
              <span className="mt-5 flex items-end justify-between gap-4">
                <span className="disp text-[2.1rem] [font-variation-settings:'wdth'_78]">{c.title}</span>
                <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-medium tracking-[0.14em] text-[color:var(--lab)]">
                  {String(i + 1).padStart(2, "0")} / {String(caseItems.length).padStart(2, "0")}
                </span>
              </span>
              <span className="mt-3 inline-flex h-11 items-center rounded-full bg-butter px-5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-vinyl">
                Open case study +
              </span>
            </motion.button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Work() {
  const reduce = useReduce();
  const [canvas, setCanvas] = useState<boolean | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const pin = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: pin,
    offset: ["start start", "end end"],
  });
  const n = caseItems.length;

  useEffect(() => {
    const m = window.matchMedia("(min-width: 900px)");
    const f = () => setCanvas(m.matches && !reduce);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, [reduce]);

  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(n - 1, Math.max(0, Math.round(v * (n - 1))))),
  );
  const close = useCallback(() => setOpen(null), []);
  const headFade = useTransform(scrollYProgress, [0, 0.035], [1, 0]);
  const items = caseItems.map((c, i) => ({
    title: c.title,
    image: c.image,
    index: i,
  }));

  return (
    <section id="work" data-sun="#11392C" data-acc="#F5CF57" className="relative">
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
      {canvas === null && <div className="h-screen" />}
      {canvas === false && <MobileList onOpen={setOpen} />}
      <div ref={pin} className={canvas ? "relative h-[400vh]" : ""}>
        {canvas && (
          <div className="sticky top-0 h-screen overflow-hidden" data-gallery>
            <WorkGallery
              items={items}
              progress={scrollYProgress}
              onOpen={setOpen}
            />
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-8 pb-8 pt-24 lg:px-12">
              <motion.div style={{ opacity: headFade }} className="flex items-start justify-between gap-8">
                <div>
                  <Label>(02) Selected work</Label>
                  <div className="mt-3 w-[min(56vw,46rem)]">
                    <Display lines={["Selected", "work"]} max="clamp(3rem,5.8vw,5.8rem)" />
                  </div>
                </div>
                <Label className="text-right">
                  Scroll to travel,
                  <br />
                  click to open
                </Label>
              </motion.div>
              <div>
                <div className="mb-5 flex items-end justify-between gap-8">
                  <div className="min-w-0">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={active}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.38, ease: EASE_OUT }}
                        className="disp truncate text-[clamp(2.2rem,4.6vw,4.6rem)] [font-variation-settings:'wdth'_82]"
                      >
                        {caseItems[active].title}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(active)}
                    className="pointer-events-auto inline-flex h-12 shrink-0 items-center rounded-full border-[3px] border-white bg-butter px-6 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-vinyl shadow-[0_8px_18px_-8px_rgb(0_0_0/0.6)] transition-transform duration-300 [transition-timing-function:var(--ease-out)] hover:-translate-y-1 hover:-rotate-2"
                  >
                    Open case study +
                  </button>
                </div>
                <div className="flex items-center gap-6">
                  <div className="h-[3px] flex-1 bg-[color:var(--line)]">
                    <motion.div className="h-full origin-left bg-butter" style={{ scaleX: scrollYProgress }} />
                  </div>
                  <p className="font-mono text-[12px] font-medium tabular-nums tracking-[0.14em]">
                    {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <CaseStudy
        items={caseItems}
        index={open}
        onClose={close}
        onNav={setOpen}
      />
    </section>
  );
}
