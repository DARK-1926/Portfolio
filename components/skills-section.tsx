"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

interface SkillsSectionProps {
  setHoveredElement: (el: HTMLElement | null) => void
}

const skillCategories = [
  {
    title: "LANGUAGES",
    icon: "{ }",
    skills: [
      { name: "Python", level: 95, color: "#3776ab" },
      { name: "JavaScript", level: 90, color: "#f7df1e" },
      { name: "TypeScript", level: 85, color: "#3178c6" },
      { name: "Java", level: 80, color: "#ed8b00" },
      { name: "C/C++", level: 75, color: "#00599c" },
    ],
  },
  {
    title: "FRAMEWORKS",
    icon: "< />",
    skills: [
      { name: "React/Next.js", level: 90, color: "#61dafb" },
      { name: "Flask", level: 85, color: "#000000" },
      { name: "TensorFlow", level: 80, color: "#ff6f00" },
      { name: "Three.js", level: 75, color: "#ffffff" },
      { name: "Node.js", level: 80, color: "#339933" },
    ],
  },
  {
    title: "AI / ML",
    icon: "◈",
    skills: [
      { name: "Deep Learning", level: 85, color: "#7c3aed" },
      { name: "NLP", level: 80, color: "#14b8a6" },
      { name: "Computer Vision", level: 85, color: "#ec4899" },
      { name: "Data Analysis", level: 90, color: "#f59e0b" },
      { name: "Model Deployment", level: 75, color: "#8b5cf6" },
    ],
  },
  {
    title: "TOOLS",
    icon: "⚙",
    skills: [
      { name: "Git/GitHub", level: 95, color: "#f05032" },
      { name: "Docker", level: 70, color: "#2496ed" },
      { name: "AWS/Cloud", level: 75, color: "#ff9900" },
      { name: "Figma", level: 85, color: "#f24e1e" },
      { name: "Vercel", level: 90, color: "#ffffff" },
    ],
  },
]

function SkillBar({
  skill,
  index,
  isInView,
}: { skill: { name: string; level: number; color: string }; index: number; isInView: boolean }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-white font-mono">{skill.name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0.5 }}
          className="text-xs font-mono"
          style={{ color: skill.color }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
          className="h-full rounded-full relative"
          style={{ backgroundColor: skill.color }}
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-r from-transparent"
            style={{ backgroundColor: `${skill.color}80` }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

function SkillCategory({
  category,
  index,
  setHoveredElement,
}: { category: (typeof skillCategories)[0]; index: number; setHoveredElement: (el: HTMLElement | null) => void }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className="relative p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm hover:border-white/20 transition-all duration-500"
      onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
      onMouseLeave={() => setHoveredElement(null)}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-2xl text-[#7c3aed]">{category.icon}</span>
        <h3 className="text-lg font-bold text-white tracking-wider">{category.title}</h3>
      </div>

      {/* Skills */}
      <div className="space-y-4">
        {category.skills.map((skill, i) => (
          <SkillBar key={skill.name} skill={skill} index={i} isInView={isInView} />
        ))}
      </div>

      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl">
        <div className="absolute top-2 right-2 w-8 h-8 border-r border-t border-[#7c3aed]/30" />
      </div>
    </motion.div>
  )
}

export function SkillsSection({ setHoveredElement }: SkillsSectionProps) {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} id="skills" className="relative min-h-screen py-32 px-4 md:px-12">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <div className="flex items-center gap-4 mb-2">
          <span className="text-[#14b8a6] text-xs tracking-[0.3em] uppercase font-mono">{"// 02"}</span>
          <div className="h-px flex-1 bg-gradient-to-r from-[#14b8a6]/50 to-transparent max-w-xs" />
        </div>
        <h2
          className="text-5xl md:text-7xl font-bold text-white"
          data-cursor-text="TECH"
          onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
          onMouseLeave={() => setHoveredElement(null)}
        >
          Tech Stack
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl">
          Constantly evolving toolkit for building intelligent and beautiful digital experiences.
        </p>
      </motion.div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {skillCategories.map((category, index) => (
          <SkillCategory key={category.title} category={category} index={index} setHoveredElement={setHoveredElement} />
        ))}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
      >
        {[
          { value: "20+", label: "Technologies" },
          { value: "15+", label: "Projects" },
          { value: "4+", label: "Certifications" },
          { value: "2+", label: "Years Coding" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ delay: 1 + i * 0.1, type: "spring" }}
            className="text-center"
            onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
            onMouseLeave={() => setHoveredElement(null)}
          >
            <p className="text-4xl md:text-5xl font-bold text-white">{stat.value}</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground font-mono mt-2">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
