import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaPython,
  FaDatabase, FaGitAlt, FaGithub,
} from 'react-icons/fa'
import { SiTailwindcss, SiDjango, SiMysql, SiPostgresql, SiVercel } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { FiUsers, FiMessageCircle, FiTarget, FiCheckCircle, FiZap, FiServer, FiCode } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { skills } from '../data/portfolioData'

const iconMap = {
  HTML5: FaHtml5, CSS3: FaCss3Alt, JavaScript: FaJs, 'React.js': FaReact,
  'Tailwind CSS': SiTailwindcss, Bootstrap: FaBootstrap, Python: FaPython,
  Django: SiDjango, 'REST API': FiServer, SQL: FaDatabase, MySQL: SiMysql,
  PostgreSQL: SiPostgresql, Git: FaGitAlt, GitHub: FaGithub, 'VS Code': VscVscode,
  PyCharm: FiCode, Vercel: SiVercel,
  Communication: FiMessageCircle, Leadership: FiTarget, 'Decision Making': FiCheckCircle,
  'Problem Solving': FiZap, 'Team Collaboration': FiUsers,
}

const categories = Object.keys(skills)

export default function Skills() {
  const [active, setActive] = useState(categories[0])

  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="WHAT I WORK WITH" title="Skills & Tools" subtitle="A toolkit built across frontend, backend, database and collaboration." />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`cursor-hover rounded-full px-5 py-2 text-sm font-medium transition-all ${
                active === cat
                  ? 'btn-primary text-white shadow-glow'
                  : 'glass text-white/60 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {skills[active].map((skill, i) => {
            const Icon = iconMap[skill.name] || FiZap
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="glass cursor-hover rounded-2xl p-5 transition-shadow hover:shadow-glow"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Icon className="text-accent" size={18} />
                    <span className="text-sm font-semibold text-white/85">{skill.name}</span>
                  </div>
                  <span className="font-mono text-xs text-white/45">{skill.level}%</span>
                </div>
                <div className="skill-bar-track h-2 w-full overflow-hidden rounded-full">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                  />
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
