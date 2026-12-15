"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { alsoBuilt, featured } from "@/lib/content";
import { CaseStudy, type CaseItem } from "./case-study";
import { AnimatePresence } from "framer-motion";
import { Display, EASE_OUT, Label, tilt, useReduce } from "./kit";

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

const W = [24, 30, 22, 28, 25]; // panel widths in vw: varied on purpose
const LIFT = [0, 7, -5, 5, -3]; // vertical drift in vh
const POS = ["10%", "30%", "0%", "50%", "20%"];

function Caption({ c, i }: { c: CaseItem; i: number }) {
  const m = c.metrics[0];
  return (
    <div className="mt-4 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="disp truncate text-[1.35rem] [font-variation-settings:'wdth'_80]">{c.title}</p>
        {m && (
          <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-snug text-[color:var(--lab)] opacity-80">
            <b className="font-mono font-bold tracking-[0.04em] text-butter">{m.value}</b> {m.label}
          </p>
        )}
      </div>
      <span className="shrink-0 pt-1 font-mono text-[10.5px] tracking-[0.14em]">{String(i + 1).padStart(2, "0")}</span>
    </div>
  );
}

function Panel({ c, i, x, vw, onOpen }: { c: CaseItem; i: number; x: MotionValue<number>; vw: number; onOpen: (i: number) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [geo, setGeo] = useState({ left: 0, w: 1 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const f = () => setGeo({ left: el.offsetLeft, w: el.offsetWidth });
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el.parentElement!);
    return () => ro.disconnect();
  }, [vw]);
  // distance of this panel's centre from the screen centre, 0 (in focus) .. 1 (a full panel away)
  const d = useTransform(x, (v) => Math.min(1, Math.abs(geo.left + geo.w / 2 + v - vw / 2) / (vw * 0.5)));
  const scale = useTransform(d, [0, 1], [1, 0.88]);
  const opacity = useTransform(d, [0, 1], [1, 0.5]);
  // image drifts slower than its frame (depth), a restrained ~8% of the frame width
  const ix = useTransform(x, (v) => ((geo.left + geo.w / 2 + v - vw / 2) / vw) * -geo.w * 0.12);
  return (
    <motion.div className="shrink-0" style={{ width: `${W[i % W.length]}vw`, scale, opacity, y: `${LIFT[i % LIFT.length]}vh` }}>
      <button ref={ref} type="button" onClick={() => onOpen(i)} aria-label={`Open case study: ${c.title}`} className="group block w-full text-left">
        <span className="sticker block aspect-[3/4] w-full overflow-hidden rounded-[16px] bg-[#0c241c]" style={{ rotate: `${tilt(i, 0.35)}deg` }}>
          <motion.span className="block h-full w-[136%] -translate-x-[8%]" style={{ x: ix }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.image}
              alt=""
              loading="lazy"
              draggable={false}
              style={{ objectPosition: `${POS[i % POS.length]} 0%` }}
              className="h-full w-full object-cover transition-transform duration-[1400ms] [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"
            />
          </motion.span>
        </span>
        <Caption c={c} i={i} />
      </button>
    </motion.div>
  );
}

function Track({ onOpen, setActive, progress, x, vw, trackRef }: {
  onOpen: (i: number) => void; setActive: (i: number) => void; progress: MotionValue<number>; x: MotionValue<number>; vw: number; trackRef: React.RefObject<HTMLDivElement | null>;
}) {
  void progress; void setActive;
  return (
    <motion.div ref={trackRef} className="relative flex h-full w-max items-center gap-[5vw] pl-[8vw] pr-[14vw] pt-10" style={{ x }}>
      <div className="w-[40vw] shrink-0">
        <Label>(02) Selected work</Label>
        <div className="mt-4">
          <Display lines={["Selected", "work"]} max="clamp(3rem,7vw,7rem)" fill="/work/jobmatch.jpg" />
        </div>
        <p className="mt-8 max-w-[26ch] font-mono text-[11px] uppercase leading-[1.8] tracking-[0.14em] opacity-80">
          Scroll to travel,
          <br />
          click a panel to open
        </p>
      </div>
      {caseItems.map((c, i) => (
        <Panel key={c.title} c={c} i={i} x={x} vw={vw} onOpen={onOpen} />
      ))}
    </motion.div>
  );
}

function MobileItem({ c, i, onOpen }: { c: CaseItem; i: number; onOpen: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0.1, 0.4, 0.6, 0.9], [0.88, 1, 1, 0.88]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.4, 0.6, 0.9], [0.5, 1, 1, 0.5]);
  return (
    <motion.li ref={ref} style={{ scale, opacity }}>
      <button type="button" onClick={() => onOpen(i)} className="block w-full text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.image} alt="" loading="lazy" className="sticker aspect-[4/5] w-full rounded-[18px] object-cover object-left-top" style={{ rotate: `${tilt(i, 0.4)}deg` }} />
        <Caption c={c} i={i} />
        <span className="mt-3 inline-flex h-11 items-center rounded-full bg-butter px-5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-vinyl">
          Open case study +
        </span>
      </button>
    </motion.li>
  );
}

function MobileList({ onOpen }: { onOpen: (i: number) => void }) {
  return (
    <div className="px-4 pb-24 pt-[clamp(7rem,14vw,10rem)] sm:px-8">
      <Label>(02) Selected work</Label>
      <div className="mb-12 mt-5">
        <Display lines={["Selected", "work"]} max="clamp(3.4rem,15vw,8rem)" fill="/work/jobmatch.jpg" />
      </div>
      <ul className="space-y-16">
        {caseItems.map((c, i) => (
          <MobileItem key={c.title} c={c} i={i} onOpen={onOpen} />
        ))}
      </ul>
    </div>
  );
}

export function Work() {
  const reduce = useReduce();
  const [track, setTrack] = useState<boolean | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const [dims, setDims] = useState({ vw: 1440, travel: 3000 });
  const pin = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pin, offset: ["start start", "end end"] });
  const n = caseItems.length;
  const x = useTransform(scrollYProgress, [0, 1], [0, -dims.travel]);

  useEffect(() => {
    const m = window.matchMedia("(min-width: 900px)");
    const f = () => setTrack(m.matches && !reduce);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, [reduce]);

  // pin height = one screen + how far the track has to travel
  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!track || !el) return;
    const f = () => setDims({ vw: window.innerWidth, travel: Math.max(0, el.scrollWidth - window.innerWidth) });
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    window.addEventListener("resize", f);
    document.fonts?.ready.then(f);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", f);
    };
  }, [track]);

  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(n - 1, Math.max(0, Math.round(((v * dims.travel + dims.vw * 0.0) / Math.max(1, dims.travel)) * (n - 1))))),
  );
  const close = useCallback(() => setOpen(null), []);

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
      {track === null && <div className="h-screen" />}
      {track === false && <MobileList onOpen={setOpen} />}
      <div ref={pin} className={track ? "relative" : ""} style={track ? { height: `calc(100vh + ${dims.travel}px)` } : undefined}>
        {track && (
          <div className="sticky top-0 h-screen overflow-hidden" data-gallery>
            <Track onOpen={setOpen} setActive={setActive} progress={scrollYProgress} x={x} vw={dims.vw} trackRef={trackRef} />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-8 pb-12 lg:px-12">
              <div className="flex items-center gap-6">
                <div className="h-[2px] flex-1 bg-[color:var(--line)]">
                  <motion.div className="h-full origin-left bg-butter" style={{ scaleX: scrollYProgress }} />
                </div>
                <p className="font-mono text-[11px] font-medium tabular-nums tracking-[0.14em]">
                  {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(active)}
                  className="pointer-events-auto inline-flex h-11 shrink-0 items-center rounded-full border-[3px] border-white bg-butter px-5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-vinyl"
                >
                  Open {caseItems[active].title} +
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <CaseStudy items={caseItems} index={open} onClose={close} onNav={setOpen} />
    </section>
  );
}
