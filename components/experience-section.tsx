"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

interface ExperienceSectionProps {
  setHoveredElement: (el: HTMLElement | null) => void
}

const experiences = [
  {
    id: "01",
    role: "Social Media Designer",
    company: "GDSC IIIT Dharwad",
    period: "2024 — Present",
    description:
      "Creating engaging visual content and campaigns to enhance audience engagement. Leading design initiatives for technical events and workshops.",
    skills: ["Figma", "Canva", "Social Media", "Branding"],
    type: "Leadership",
    color: "#7c3aed",
  },
  {
    id: "02",
    role: "BS Data Science",
    company: "IIT Madras",
    period: "2024 — Present",
    description:
      "Pursuing advanced studies in Data Science with focus on machine learning, statistics, and computational thinking. Expected GPA: 9.63",
    skills: ["Machine Learning", "Statistics", "Python", "Data Analysis"],
    type: "Education",
    color: "#14b8a6",
  },
  {
    id: "03",
    role: "B.Tech CSE",
    company: "IIIT Dharwad",
    period: "2024 — 2028",
    description:
      "Core Computer Science curriculum with emphasis on AI, algorithms, and software development. Current CGPA: 8.96",
    skills: ["DSA", "AI/ML", "Web Dev", "Cloud"],
    type: "Education",
    color: "#ec4899",
  },
]

const certifications = [
  { name: "OCI 2025 AI Foundations Associate", issuer: "Oracle", year: "2024", color: "#f59e0b" },
  { name: "OCI 2025 Data Science Professional", issuer: "Oracle", year: "2024", color: "#14b8a6" },
  { name: "CS50 AI with Python", issuer: "Harvard", year: "2024", color: "#7c3aed" },
  { name: "CS50 Python Programming", issuer: "Harvard", year: "2024", color: "#ec4899" },
]

function TimelineItem({
  experience,
  index,
  setHoveredElement,
}: { experience: (typeof experiences)[0]; index: number; setHoveredElement: (el: HTMLElement | null) => void }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className={`relative flex ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-8`}
    >
      {/* Timeline line */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

      {/* Timeline dot */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full items-center justify-center z-10"
        style={{ backgroundColor: experience.color }}
      >
        <div className="w-2 h-2 rounded-full bg-white" />
      </motion.div>

      {/* Content */}
      <div className="flex-1" />
      <motion.div
        className="flex-1 p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm hover:border-white/20 transition-all duration-500 cursor-pointer"
        style={{ borderColor: isExpanded ? `${experience.color}40` : undefined }}
        onClick={() => setIsExpanded(!isExpanded)}
        onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
        onMouseLeave={() => setHoveredElement(null)}
        whileHover={{ scale: 1.02 }}
      >
        {/* Type badge */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-[10px] px-3 py-1 rounded-full font-mono"
            style={{ backgroundColor: `${experience.color}20`, color: experience.color }}
          >
            {experience.type}
          </span>
          <span className="text-xs text-muted-foreground font-mono">{experience.id}</span>
        </div>

        <h3 className="text-xl font-bold text-white mb-1">{experience.role}</h3>
        <p className="text-sm font-mono mb-2" style={{ color: experience.color }}>
          {experience.company}
        </p>
        <p className="text-xs text-muted-foreground font-mono mb-4">{experience.period}</p>

        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
          className="overflow-hidden"
        >
          <p className="text-muted-foreground text-sm mb-4">{experience.description}</p>
          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skill) => (
              <span
                key={skill}
                className="text-[10px] px-2 py-1 rounded-full border border-white/20 text-muted-foreground font-mono"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function ExperienceSection({ setHoveredElement }: ExperienceSectionProps) {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} id="experience" className="relative min-h-screen py-32 px-4 md:px-12">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <div className="flex items-center gap-4 mb-2">
          <span className="text-[#ec4899] text-xs tracking-[0.3em] uppercase font-mono">{"// 03"}</span>
          <div className="h-px flex-1 bg-gradient-to-r from-[#ec4899]/50 to-transparent max-w-xs" />
        </div>
        <h2
          className="text-5xl md:text-7xl font-bold text-white"
          data-cursor-text="JOURNEY"
          onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
          onMouseLeave={() => setHoveredElement(null)}
        >
          Experience
        </h2>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto space-y-12 mb-20">
        {experiences.map((exp, index) => (
          <TimelineItem key={exp.id} experience={exp} index={index} setHoveredElement={setHoveredElement} />
        ))}
      </div>

      {/* Certifications */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
          <span className="text-[#f59e0b]">◆</span>
          Certifications
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-white/20 transition-all duration-300"
              onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
              onMouseLeave={() => setHoveredElement(null)}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white font-medium text-sm">{cert.name}</p>
                  <p className="text-muted-foreground text-xs font-mono mt-1">{cert.issuer}</p>
                </div>
                <span className="text-xs font-mono" style={{ color: cert.color }}>
                  {cert.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
