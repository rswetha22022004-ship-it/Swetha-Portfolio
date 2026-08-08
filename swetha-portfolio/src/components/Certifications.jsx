import { motion } from 'framer-motion'
import { FiAward, FiCheckCircle } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { certifications, achievements } from '../data/portfolioData'

export default function Certifications() {
  return (
    <section id="certificates" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="CREDENTIALS" title="Certifications" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass cursor-hover flex items-start gap-4 rounded-2xl p-5 hover:shadow-glow"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-secondary/25 to-primary/25 text-secondary">
                <FiAward size={20} />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white">{cert.title}</h3>
                <p className="mt-1 text-sm text-white/50">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <SectionHeading eyebrow="MILESTONES" title="Achievements" />
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
            {achievements.map((a, i) => (
              <motion.div
                key={a}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass flex items-start gap-3 rounded-xl p-4"
              >
                <FiCheckCircle className="mt-0.5 shrink-0 text-accent" size={16} />
                <p className="text-sm text-white/65">{a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
