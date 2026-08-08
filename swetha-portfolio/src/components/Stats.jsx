import { useEffect, useState, useRef } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { projects, certifications, skills } from '../data/portfolioData'

const totalSkills = Object.values(skills).reduce((sum, arr) => sum + arr.length, 0)

const stats = [
  { label: 'Projects Built', value: projects.length },
  { label: 'Certifications', value: certifications.length },
  { label: 'Technologies', value: totalSkills },
  { label: 'Graduation Year', value: 2026, suffix: '' },
]

function Counter({ value, suffix = '+' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className="font-display text-4xl font-bold gradient-text sm:text-5xl">
      {display}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <Counter value={s.value} suffix={s.suffix ?? '+'} />
              <p className="mt-1 text-xs uppercase tracking-wider text-white/45">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
