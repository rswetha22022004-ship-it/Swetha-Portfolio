import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolioData'

const filters = ['All', 'Full Stack', 'Frontend', 'Backend']

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="SELECTED WORK" title="Projects" subtitle="A mix of full-stack platforms, frontend builds and backend systems." />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`cursor-hover rounded-full px-5 py-2 text-sm font-medium transition-all ${
                filter === f ? 'btn-primary text-white shadow-glow' : 'glass text-white/60 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((project, i) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className="glass group relative overflow-hidden rounded-3xl p-7 transition-shadow hover:shadow-glow-lg"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 blur-2xl transition-opacity group-hover:opacity-80" />

                <div className="relative flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/25 to-secondary/25 text-secondary">
                    <FiFolder size={22} />
                  </div>
                  <span className="rounded-full glass px-3 py-1 text-[11px] font-medium text-white/50">{project.category}</span>
                </div>

                <h3 className="relative mt-5 font-display text-xl font-bold text-white">{project.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-white/55">{project.description}</p>

                <div className="relative mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/60">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="relative mt-6 flex gap-3">
                  <a href={project.github} target="_blank" rel="noreferrer" className="cursor-hover flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white">
                    <FiGithub /> GitHub
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="cursor-hover flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white">
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
