import { motion } from 'framer-motion'
import { FiLayout, FiServer, FiLayers, FiSmartphone, FiShare2 } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { services } from '../data/portfolioData'

const icons = [FiLayout, FiServer, FiLayers, FiSmartphone, FiShare2]

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="WHAT I OFFER" title="Services" subtitle="Practical, production-minded help across the stack." />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass cursor-hover rounded-2xl p-7 hover:shadow-glow-lg"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/25 via-secondary/20 to-accent/25 text-accent">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{s.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
