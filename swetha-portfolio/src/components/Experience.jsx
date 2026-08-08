import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { experienceTimeline } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="MY JOURNEY" title="Experience Timeline" subtitle="From first line of code to full-stack projects." />

        <div className="relative">
          <div className="timeline-line absolute left-[15px] top-0 h-full w-[2px] sm:left-1/2 sm:-translate-x-1/2" />

          {experienceTimeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`relative mb-10 flex items-start gap-6 sm:mb-14 sm:w-1/2 ${
                i % 2 === 0 ? 'sm:pr-10' : 'sm:ml-auto sm:pl-10 sm:text-left'
              }`}
            >
              <div
                className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full glass-strong shadow-glow sm:left-auto"
                style={window.innerWidth >= 640 ? (i % 2 === 0 ? { right: '-16.5px' } : { left: '-16.5px' }) : {}}
              >
                <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-primary to-accent" />
              </div>

              <div className="glass ml-12 cursor-hover rounded-2xl p-5 sm:ml-0">
                <span className="font-mono text-xs font-semibold text-accent">{item.year}</span>
                <h3 className="mt-1 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-white/55">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
