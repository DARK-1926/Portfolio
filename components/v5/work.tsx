"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { alsoBuilt, featured } from "@/lib/content";
import { CaseStudy, type CaseItem } from "./case-study";
import { EASE_OUT, Label, MaskLines } from "./kit";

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
    <div className="px-5 pb-20 pt-24 sm:px-8">
      <Label>(02) Selected work</Label>
      <MaskLines
        lines={[
          "Selected",
          <i key="w" className="text-accent">
            work
          </i>,
        ]}
        className="mb-10 mt-4 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]"
      />
      <ul className="space-y-10">
        {caseItems.map((c, i) => (
          <li key={c.title}>
            <motion.button
              type="button"
              onClick={() => onOpen(i)}
              className="block w-full text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1, ease: EASE_OUT }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image}
                alt=""
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <span className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-display text-[2rem] leading-none">
                  {c.title}
                </span>
                <span className="font-mono text-[11px] tracking-[0.16em] text-muted">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(caseItems.length).padStart(2, "0")}
                </span>
              </span>
              <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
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
  const reduce = useReducedMotion();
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
  const headFade = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const items = caseItems.map((c, i) => ({
    title: c.title,
    image: c.image,
    index: i,
  }));

  return (
    <section id="work" data-sun="#11392C" data-acc="#F5CF57" className="ch-dark relative">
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
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-8 pb-9 pt-24 lg:px-12">
              <motion.div style={{ opacity: headFade }} className="flex items-start justify-between">
                <div>
                  <Label>(02) Selected work</Label>
                  <MaskLines
                    lines={[
                      "Selected",
                      <i key="w" className="text-accent">
                        work
                      </i>,
                    ]}
                    className="mt-3 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]"
                  />
                </div>
                <Label className="text-right">
                  Scroll to travel,
                  <br />
                  click to open
                </Label>
              </motion.div>
              <div className="flex items-end justify-between">
                <div className="mr-10 mb-2 h-px flex-1 bg-[var(--line)]"><motion.div className="h-px origin-left bg-accent" style={{ scaleX: scrollYProgress }} /></div>
                <p className="font-display text-[clamp(1.6rem,2.4vw,2.4rem)] leading-none tabular-nums">
                  {String(active + 1).padStart(2, "0")}
                  <span className="text-muted">
                    {" "}
                    / {String(n).padStart(2, "0")}
                  </span>
                </p>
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
