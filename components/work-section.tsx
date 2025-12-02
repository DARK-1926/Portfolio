"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"

interface WorkSectionProps {
  setHoveredElement: (el: HTMLElement | null) => void
}

const projects = [
  {
    id: "01",
    title: "MUSIC-BASED-ON-MOOD",
    category: "AI / MACHINE LEARNING",
    description:
      "An AI project that combines mood detection and music recommendation. Built a mood-detection system using facial expression recognition libraries and implemented playlist recommendation algorithms based on mood with a responsive Flask UI interface.",
    tech: ["Python", "Flask", "OpenCV", "TensorFlow", "Spotify API"],
    metrics: { accuracy: "94%", users: "500+", latency: "50ms" },
    color: "#7c3aed",
  },
  {
    id: "02",
    title: "SENTIMENT ANALYSIS WITH REDDIT PLUGIN",
    category: "NLP / DATA SCIENCE",
    description:
      "Implemented automated sentiment analysis on Reddit posts using NLP. Integrated Reddit API to fetch live data and analyze trends, studying public emotion trends across various subreddits.",
    tech: ["Python", "NLP", "Scikit-Learn", "Reddit API", "Pandas"],
    metrics: { accuracy: "91%", posts: "50K+", speed: "100/s" },
    color: "#14b8a6",
  },
  {
    id: "03",
    title: "IIIT DHARWAD WEBSITE",
    category: "WEB DEVELOPMENT",
    description:
      "Contributing to the official institute website by supporting front-end updates using TypeScript, Turbopack, and CMS. Enhancing UI consistency and performance metrics to ensure a responsive, accessible user experience.",
    tech: ["TypeScript", "Next.js", "Turbopack", "CMS", "Vercel"],
    metrics: { performance: "98", uptime: "99.9%", load: "1.2s" },
    color: "#ec4899",
  },
  {
    id: "04",
    title: "NETWORK ANALYZER",
    category: "CYBERSECURITY / PYTHON",
    description:
      "A Python-based project to capture and analyze network packets efficiently. Built for understanding network-level analysis and cybersecurity concepts.",
    tech: ["Python", "Scapy", "Wireshark", "Network Analysis", "Security"],
    metrics: { packets: "10K+", protocols: "20+", speed: "Real-time" },
    color: "#f59e0b",
  },
]

function ProjectCard({
  project,
  index,
  setHoveredElement,
}: { project: (typeof projects)[0]; index: number; setHoveredElement: (el: HTMLElement | null) => void }) {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, margin: "-100px" })
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
      onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
      onMouseLeave={() => setHoveredElement(null)}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div
        className="relative border rounded-2xl p-8 md:p-10 backdrop-blur-sm transition-all duration-500 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.color}06 0%, transparent 50%)`,
          borderColor: `rgba(255,255,255,0.08)`,
        }}
      >
        {/* Project Number */}
        <div className="absolute top-6 right-6 flex items-center gap-2">
          <span className="text-muted-foreground/30 text-xs font-mono">{project.id}</span>
          <motion.div
            animate={{ rotate: isExpanded ? 45 : 0 }}
            transition={{ duration: 0.4 }}
            className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center"
          >
            <span className="text-white/50 text-xs">+</span>
          </motion.div>
        </div>

        {/* Category */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }} />
          <p className="text-xs tracking-[0.3em] uppercase font-mono" style={{ color: project.color }}>
            {project.category}
          </p>
        </div>

        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white transition-all duration-500">{project.title}</h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm md:text-base mb-6 max-w-2xl leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1.5 rounded-full border bg-white/5 text-muted-foreground hover:text-white hover:border-white/30 transition-all duration-300 font-mono"
              style={{ borderColor: `rgba(255,255,255,0.1)` }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Metrics - expanded */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
            {Object.entries(project.metrics).map(([key, value]) => (
              <div key={key} className="text-center">
                <p className="text-2xl font-bold" style={{ color: project.color }}>
                  {value}
                </p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">{key}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hover line */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 rounded-full"
          initial={{ width: 0 }}
          whileHover={{ width: "100%" }}
          style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </motion.div>
  )
}

export function WorkSection({ setHoveredElement }: WorkSectionProps) {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-200px" })
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] })
  const x = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section ref={sectionRef} id="work" className="relative min-h-screen py-32 px-4 md:px-12">
      {/* Animated background text */}
      <motion.div style={{ x }} className="absolute top-20 left-0 right-0 overflow-hidden pointer-events-none">
        <p className="text-[18vw] font-bold text-white/[0.015] whitespace-nowrap">PROJECTS</p>
      </motion.div>

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="mb-20 relative"
      >
        <div className="flex items-center gap-4 mb-2">
          <span className="text-[#7c3aed] text-xs tracking-[0.3em] uppercase font-mono">{"// 01"}</span>
          <div className="h-px flex-1 bg-gradient-to-r from-[#7c3aed]/40 to-transparent max-w-xs" />
        </div>
        <h2
          className="text-5xl md:text-7xl font-bold text-white"
          data-cursor-text="VIEW"
          onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
          onMouseLeave={() => setHoveredElement(null)}
        >
          Selected Projects
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl">
          A showcase of my recent work in AI, web development, and creative technology. Click to expand details.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} setHoveredElement={setHoveredElement} />
        ))}
      </div>

      {/* View More CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mt-16 text-center"
      >
        <a
          href="https://github.com/DARK-1926"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.06] hover:border-white/25 transition-all duration-500 font-mono text-sm"
          data-cursor-text="GITHUB"
          onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
          onMouseLeave={() => setHoveredElement(null)}
        >
          <span>VIEW ALL ON GITHUB</span>
          <span className="text-[#7c3aed]">→</span>
        </a>
      </motion.div>
    </section>
  )
}
