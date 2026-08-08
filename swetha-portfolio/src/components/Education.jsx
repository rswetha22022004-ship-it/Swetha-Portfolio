import { motion } from 'framer-motion'
import { FiBookOpen } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { education } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="ACADEMICS" title="Education" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass cursor-hover rounded-2xl p-7 hover:shadow-glow"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/25 text-accent">
                <FiBookOpen size={20} />
              </div>
              <span className="font-mono text-xs text-white/45">{edu.period}</span>
              <h3 className="mt-1 font-display text-lg font-bold text-white">{edu.degree}</h3>
              <p className="mt-1 text-sm text-white/55">{edu.institute}</p>
              <p className="mt-3 text-sm font-semibold text-secondary">{edu.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
