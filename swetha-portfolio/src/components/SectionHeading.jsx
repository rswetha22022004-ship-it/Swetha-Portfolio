import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className={`mb-14 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : ''}`}
    >
      <span className="section-eyebrow text-xs font-semibold text-accent">{eyebrow}</span>
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-white/55">{subtitle}</p>}
    </motion.div>
  )
}
