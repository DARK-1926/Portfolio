"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"

interface AboutSectionProps {
  setHoveredElement: (el: HTMLElement | null) => void
}

export function AboutSection({ setHoveredElement }: AboutSectionProps) {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [activeTab, setActiveTab] = useState(0)

  const tabs = ["PROFILE", "INTERESTS", "GOALS"]

  const content = [
    {
      title: "Who I Am",
      text: "I'm a passionate Computer Science student with an insatiable curiosity for AI, web development, and cloud technologies. My journey in tech is driven by a desire to create intelligent solutions that make a real impact. Currently pursuing dual degrees at IIIT Dharwad (B.Tech) and IIT Madras (BS Data Science), I combine theoretical knowledge with practical skills.",
    },
    {
      title: "What Drives Me",
      text: "Beyond code, I'm fascinated by the intersection of technology and creativity. I spend time exploring 3D graphics, generative art, and the latest in AI research. Music production, digital art, and gaming help me maintain a creative balance while inspiring innovative approaches to problem-solving.",
    },
    {
      title: "Where I'm Heading",
      text: "My vision is to become a pioneer in AI-driven applications that enhance human capabilities. I aim to contribute to cutting-edge research while building products that millions of people use daily. The future I'm working towards involves seamless human-AI collaboration across all domains.",
    },
  ]

  // Auto-rotate tabs
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % tabs.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative min-h-screen py-32 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-2">
            <span className="text-[#f59e0b] text-xs tracking-[0.3em] uppercase font-mono">{"// 04"}</span>
            <div className="h-px flex-1 bg-gradient-to-r from-[#f59e0b]/50 to-transparent max-w-xs" />
          </div>
          <h2
            className="text-5xl md:text-7xl font-bold text-white"
            data-cursor-text="ME"
            onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
            onMouseLeave={() => setHoveredElement(null)}
          >
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative"
          >
            <div
              className="rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden"
              onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
              onMouseLeave={() => setHoveredElement(null)}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-4 text-xs font-mono text-muted-foreground">mohit@portfolio ~ </span>
              </div>

              {/* Terminal content */}
              <div className="p-6 font-mono text-sm">
                <p className="text-[#14b8a6]">$ cat about.json</p>
                <div className="mt-4 text-muted-foreground">
                  <p>{"{"}</p>
                  <p className="ml-4">
                    <span className="text-[#7c3aed]">"name"</span>:{" "}
                    <span className="text-[#f59e0b]">"Mohit Kumar"</span>,
                  </p>
                  <p className="ml-4">
                    <span className="text-[#7c3aed]">"role"</span>:{" "}
                    <span className="text-[#f59e0b]">"AI Engineer & Developer"</span>,
                  </p>
                  <p className="ml-4">
                    <span className="text-[#7c3aed]">"location"</span>:{" "}
                    <span className="text-[#f59e0b]">"Dharwad, India"</span>,
                  </p>
                  <p className="ml-4">
                    <span className="text-[#7c3aed]">"education"</span>: [
                  </p>
                  <p className="ml-8 text-[#f59e0b]">"IIIT Dharwad - B.Tech CSE",</p>
                  <p className="ml-8 text-[#f59e0b]">"IIT Madras - BS Data Science"</p>
                  <p className="ml-4">],</p>
                  <p className="ml-4">
                    <span className="text-[#7c3aed]">"status"</span>:{" "}
                    <span className="text-[#14b8a6]">"Available for opportunities"</span>
                  </p>
                  <p>{"}"}</p>
                </div>
                <p className="mt-4 text-[#14b8a6]">
                  $ <span className="animate-pulse">_</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Tabbed Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {/* Tabs */}
            <div className="flex gap-4 mb-8">
              {tabs.map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(i)}
                  className={`px-4 py-2 text-xs font-mono tracking-wider transition-all duration-300 rounded-full ${
                    activeTab === i ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white"
                  }`}
                  onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">{content[activeTab].title}</h3>
              <p className="text-muted-foreground leading-relaxed">{content[activeTab].text}</p>
            </motion.div>

            {/* Progress indicator */}
            <div className="flex gap-2 mt-8">
              {tabs.map((_, i) => (
                <div key={i} className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: activeTab === i ? "100%" : "0%" }}
                    transition={{ duration: activeTab === i ? 5 : 0 }}
                    className="h-full bg-gradient-to-r from-[#7c3aed] to-[#14b8a6]"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Fun Facts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: "☕", label: "Cups of Coffee", value: "1000+", color: "#f59e0b" },
            { icon: "🎧", label: "Hours of Music", value: "5000+", color: "#7c3aed" },
            { icon: "📚", label: "Books Read", value: "50+", color: "#14b8a6" },
            { icon: "🎮", label: "Games Played", value: "200+", color: "#ec4899" },
          ].map((fact, i) => (
            <motion.div
              key={fact.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-4 rounded-xl border border-white/10 bg-white/[0.02] text-center"
              onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
              onMouseLeave={() => setHoveredElement(null)}
            >
              <span className="text-2xl">{fact.icon}</span>
              <p className="text-xl font-bold mt-2" style={{ color: fact.color }}>
                {fact.value}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">{fact.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
