"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

interface ContactSectionProps {
  setHoveredElement: (el: HTMLElement | null) => void
}

export function ContactSection({ setHoveredElement }: ContactSectionProps) {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [formState, setFormState] = useState({ name: "", email: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setFormState({ name: "", email: "", message: "" })
  }

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/DARK-1926", icon: "◈" },
    { name: "LinkedIn", url: "https://linkedin.com/in/mohit-kumar", icon: "◇" },
    { name: "Email", url: "mailto:24bcs076@iiitdwd.ac.in", icon: "◆" },
  ]

  return (
    <section ref={sectionRef} id="contact" className="relative min-h-screen py-32 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#7c3aed]/40" />
            <span className="text-[#7c3aed] text-xs tracking-[0.3em] uppercase font-mono">{"// 05"}</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#7c3aed]/40" />
          </div>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white">
            Let's Create
            <br />
            <span className="text-violet-400">Together</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-mono text-muted-foreground mb-2 uppercase tracking-widest">
                  Name
                </label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:border-violet-500/40 focus:outline-none transition-all duration-300 font-mono"
                  placeholder="Your name"
                  onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
                  onMouseLeave={() => setHoveredElement(null)}
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted-foreground mb-2 uppercase tracking-widest">
                  Email
                </label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:border-violet-500/40 focus:outline-none transition-all duration-300 font-mono"
                  placeholder="your@email.com"
                  onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
                  onMouseLeave={() => setHoveredElement(null)}
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted-foreground mb-2 uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  rows={5}
                  className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:border-violet-500/40 focus:outline-none transition-all duration-300 resize-none font-mono"
                  placeholder="Your message..."
                  onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
                  onMouseLeave={() => setHoveredElement(null)}
                />
              </div>
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-teal-500 text-white font-bold tracking-wider uppercase relative overflow-hidden disabled:opacity-50 transition-all duration-300"
                onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <span className="relative z-10">{isSubmitting ? "SENDING..." : "SEND MESSAGE"}</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Info card */}
            <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-lg font-bold text-white mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-violet-400">◆</span>
                  <span className="text-muted-foreground font-mono text-sm">24bcs076@iiitdwd.ac.in</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-teal-400">◆</span>
                  <span className="text-muted-foreground font-mono text-sm">+91 94449 21501</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-pink-400">◆</span>
                  <span className="text-muted-foreground font-mono text-sm">Dharwad / Chennai, India</span>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="grid grid-cols-3 gap-4">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -3 }}
                  className="p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-violet-500/30 transition-all duration-300 flex flex-col items-center gap-2"
                  onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <span className="text-violet-400 text-lg">{link.icon}</span>
                  <span className="text-white font-mono text-xs">{link.name}</span>
                </motion.a>
              ))}
            </div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="p-4 rounded-xl border border-teal-500/20 bg-teal-500/5"
            >
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-teal-400 font-mono text-sm">
                  Available for freelance & full-time opportunities
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted-foreground text-xs font-mono">© 2025 MOHIT KUMAR. ALL RIGHTS RESERVED.</p>
          <p className="text-muted-foreground text-xs font-mono">DESIGNED & BUILT WITH PASSION IN INDIA</p>
        </motion.div>
      </div>
    </section>
  )
}
