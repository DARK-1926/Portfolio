"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState, useEffect } from "react"

interface HeroSectionProps {
  setHoveredElement: (el: HTMLElement | null) => void
}

export function HeroSection({ setHoveredElement }: HeroSectionProps) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const roles = ["AI ENGINEER", "WEB DEVELOPER", "DATA SCIENTIST", "CS STUDENT @ IIIT DHARWAD"]
  const [currentRole, setCurrentRole] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-4 overflow-hidden"
    >
      <motion.div style={{ y, opacity }} className="text-center blend-text relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 80 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-zinc-500 text-sm md:text-base tracking-[0.4em] uppercase font-mono mb-6"
          >
            Hello, I'm
          </motion.p>

          <h1
            className="text-[12vw] md:text-[10vw] font-bold leading-[0.9] tracking-tighter text-white"
            data-cursor-text="HELLO"
            onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
            onMouseLeave={() => setHoveredElement(null)}
          >
            MOHIT KUMAR
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isVisible ? 1 : 0 }}
            transition={{ duration: 1.2, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="h-0.5 bg-gradient-to-r from-transparent via-violet-500/60 to-transparent mt-6 origin-center"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-8 h-8 overflow-hidden"
        >
          <motion.p
            key={currentRole}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-violet-400 text-sm md:text-base tracking-[0.3em] uppercase font-mono"
          >
            {roles[currentRole]}
          </motion.p>
        </motion.div>

        {/* Status badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="flex flex-wrap justify-center gap-3 mt-10"
        >
          {[
            { label: "AVAILABLE FOR WORK", color: "#2dd4bf" },
            { label: "GITHUB: DARK-1926", color: "#8b5cf6" },
          ].map((badge) => (
            <motion.a
              key={badge.label}
              href={badge.label.includes("GITHUB") ? "https://github.com/DARK-1926" : "#contact"}
              target={badge.label.includes("GITHUB") ? "_blank" : undefined}
              rel={badge.label.includes("GITHUB") ? "noopener noreferrer" : undefined}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm hover:border-white/20 transition-colors"
              onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
              onMouseLeave={() => setHoveredElement(null)}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: badge.color }} />
              <span className="text-xs tracking-widest text-zinc-400 font-mono">{badge.label}</span>
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2.5, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
          onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
          onMouseLeave={() => setHoveredElement(null)}
        >
          <span className="text-zinc-500 text-xs tracking-[0.2em] uppercase font-mono">Scroll</span>
          <div className="w-5 h-9 rounded-full border border-white/15 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
              className="w-1 h-2.5 rounded-full bg-gradient-to-b from-violet-500 to-teal-400"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Corner decorations - updated with resume info */}
      <div className="absolute top-24 left-8 text-zinc-600 text-[10px] font-mono space-y-1">
        <p>PORTFOLIO.v2</p>
        <p>2025</p>
      </div>
      <div className="absolute top-24 right-8 text-zinc-600 text-[10px] font-mono text-right space-y-1">
        <p>B.TECH CSE - IIIT DWD</p>
        <p>BS DS - IIT MADRAS</p>
      </div>
    </section>
  )
}
