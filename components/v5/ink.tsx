"use client"
// A fountain pen that sketches across the page: each section's top gap gets a loopy ink
// stroke drawn by scroll, with a detailed pen riding its tip. Scroll up and it rewinds.
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const W = 1000
const H = 140

export const SKETCH = {
  // swoop left -> right with two loops
  a: "M40 30 C 160 20, 200 110, 300 95 C 360 86, 380 40, 350 30 C 318 20, 300 70, 340 88 C 430 128, 560 40, 640 60 C 720 80, 700 120, 660 110 C 620 100, 650 50, 720 55 C 820 62, 880 110, 960 100",
  // right -> left with a curl and a small star
  b: "M960 25 C 860 30, 820 110, 720 100 C 660 94, 650 50, 690 45 C 730 40, 720 100, 640 110 C 520 125, 470 40, 380 50 C 300 58, 320 115, 260 112 C 200 108, 230 60, 270 70 C 300 78, 200 120, 40 100",
  // zig to a heart
  c: "M40 40 C 140 30, 180 100, 280 90 S 420 40, 500 60 C 560 75, 560 120, 520 118 C 480 116, 490 70, 540 80 C 640 100, 700 40, 800 60 C 840 68, 850 40, 880 38 C 905 36, 915 62, 890 85 L 880 100 L 870 85 C 845 62, 855 36, 880 38",
}

export function Pen() {
  // detailed fountain pen, tip at (0,0) of its own box (bottom-left), tilted like it's in a hand
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" className="drop-shadow-[6px_10px_6px_rgba(0,0,0,0.28)]">
      <defs>
        <linearGradient id="barrel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2B47C9" />
          <stop offset="0.45" stopColor="#0E1E6B" />
          <stop offset="1" stopColor="#060D33" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE7A3" />
          <stop offset="0.5" stopColor="#D9A93A" />
          <stop offset="1" stopColor="#8A6418" />
        </linearGradient>
      </defs>
      <g transform="translate(2 118) rotate(-42)">
        {/* nib */}
        <path d="M0 0 L16 -6 L22 0 L16 6 Z" fill="url(#gold)" />
        <line x1="1" y1="0" x2="15" y2="0" stroke="#3a2a08" strokeWidth="0.8" />
        <circle cx="15" cy="0" r="1.2" fill="#3a2a08" />
        {/* grip + body */}
        <path d="M20 -6 L40 -8 L40 8 L20 6 Z" fill="#111" />
        <rect x="40" y="-9" width="4" height="18" fill="url(#gold)" />
        <rect x="44" y="-9.5" width="78" height="19" rx="4" fill="url(#barrel)" />
        <rect x="48" y="-6" width="70" height="3" rx="1.5" fill="#fff" opacity="0.22" />
        <rect x="70" y="-10" width="3" height="20" fill="url(#gold)" />
        {/* clip */}
        <path d="M76 -11 L118 -11 Q121 -11 121 -8 L121 -6 L80 -6 Z" fill="url(#gold)" />
      </g>
    </svg>
  )
}

export function Sketch({ d, color = "#1F3FBF", className = "" }: { d: string; color?: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  const reduce = useReducedMotion()
  const [len, setLen] = useState(0)
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.95", "end 0.35"] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const offset = useTransform(p, (v) => len * (1 - v))
  const [tip, setTip] = useState<{ x: number; y: number; on: boolean }>({ x: 0, y: 0, on: false })

  useEffect(() => {
    if (path.current) setLen(path.current.getTotalLength())
  }, [])
  useMotionValueEvent(p, "change", (v) => {
    const el = path.current
    if (!el || !len) return
    const pt = el.getPointAtLength(Math.max(0.5, v * len))
    setTip({ x: pt.x, y: pt.y, on: v > 0.005 && v < 0.995 })
  })

  return (
    <div ref={box} aria-hidden className={`pointer-events-none absolute inset-x-0 z-[5] mx-auto w-full max-w-[1500px] px-4 sm:px-8 lg:px-12 ${className}`}>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible">
          <motion.path
            ref={path}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={reduce ? undefined : { strokeDasharray: len || 1, strokeDashoffset: len ? offset : len }}
          />
        </svg>
        {!reduce && (
          <div
            className="absolute left-0 top-0 transition-opacity duration-300"
            style={{
              opacity: tip.on ? 1 : 0,
              left: `${(tip.x / W) * 100}%`,
              top: `${(tip.y / H) * 100}%`,
            }}
          >
            <div className="-translate-y-full scale-[0.55] origin-bottom-left md:scale-100">
              <Pen />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
