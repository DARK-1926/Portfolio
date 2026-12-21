"use client"
// Scroll-driven ink line: a hand-wavy stroke in the right gutter that draws as you scroll,
// with a small nib riding its tip. Scroll back up and the pen rewinds. Composite-only work:
// one stroke-dashoffset + one transform per frame.
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const D =
  "M30 0 C 10 60, 50 110, 28 170 S 8 280, 34 340 S 52 450, 24 520 S 6 640, 32 700 S 50 820, 26 880 S 14 960, 30 1000"

export function InkLine() {
  const path = useRef<SVGPathElement>(null)
  const [len, setLen] = useState(0)
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const offset = useTransform(p, (v) => len * (1 - v))
  const [tip, setTip] = useState({ x: 30, y: 0, a: 90 })

  useEffect(() => {
    if (path.current) setLen(path.current.getTotalLength())
  }, [])
  useMotionValueEvent(p, "change", (v) => {
    const el = path.current
    if (!el || !len) return
    const l = Math.max(0.5, v * len)
    const a = el.getPointAtLength(l)
    const b = el.getPointAtLength(Math.max(0, l - 4))
    setTip({ x: a.x, y: a.y, a: (Math.atan2(a.y - b.y, a.x - b.x) * 180) / Math.PI })
  })

  return (
    <div aria-hidden className="pointer-events-none fixed inset-y-0 right-1 z-[45] w-10 py-16 md:right-3 md:w-14 print:hidden">
      <svg viewBox="0 0 60 1000" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <path d={D} fill="none" stroke="currentColor" strokeOpacity={0.12} strokeWidth={1} strokeDasharray="2 6" vectorEffect="non-scaling-stroke" className="text-[color:var(--ink,#121212)]" />
        <motion.path
          ref={path}
          d={D}
          fill="none"
          stroke="#1F3FBF"
          strokeWidth={2.25}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ strokeDasharray: len || 1, strokeDashoffset: len ? offset : 1 }}
        />
      </svg>
      {/* nib: positioned in % of the box so it tracks the non-uniformly scaled path */}
      <div
        className="absolute left-0 top-16 h-[calc(100%-8rem)] w-full"
        style={{ transform: "translateZ(0)" }}
      >
        <div
          className="absolute"
          style={{ left: `${(tip.x / 60) * 100}%`, top: `${tip.y / 10}%`, transform: `translate(-50%,-100%) rotate(${tip.a - 90}deg)`, transformOrigin: "50% 100%" }}
        >
          <svg width="14" height="34" viewBox="0 0 14 34">
            <path d="M7 34 L2 20 L2 4 Q7 0 12 4 L12 20 Z" fill="#121212" />
            <path d="M7 34 L4 22 L10 22 Z" fill="#E6B84A" />
            <line x1="7" y1="33" x2="7" y2="24" stroke="#121212" strokeWidth="0.8" />
          </svg>
        </div>
      </div>
    </div>
  )
}
