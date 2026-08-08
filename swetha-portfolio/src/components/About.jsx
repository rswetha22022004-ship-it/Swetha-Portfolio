import { motion } from 'framer-motion'
import { FiZap, FiTarget, FiUsers, FiFeather, FiCode } from 'react-icons/fi'
import profileImg from '../assets/profile.jpg'
import SectionHeading from './SectionHeading'
import { profile, aboutHighlights } from '../data/portfolioData'

const icons = [FiZap, FiTarget, FiUsers, FiFeather, FiCode]

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="ABOUT ME" title="The person behind the code" />

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto lg:col-span-2"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/40 via-secondary/30 to-accent/30 blur-2xl" />
            <div className="glass-strong relative w-64 overflow-hidden rounded-3xl p-2 shadow-glow sm:w-72">
              <img src={profileImg} alt="Swetha R" className="rounded-2xl object-cover object-top" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <p className="text-lg leading-relaxed text-white/70">
              I am a passionate Computer Science Engineering student with strong knowledge in{' '}
              <span className="text-white font-medium">Python, React.js, Django, JavaScript, HTML, CSS and SQL</span>.
            </p>
            <p className="mt-4 leading-relaxed text-white/55">
              I enjoy building real-world applications with clean UI and scalable backend systems. I love solving
              problems, learning modern technologies and creating software that improves user experience.
            </p>
            <p className="mt-4 leading-relaxed text-white/55">{profile.lookingFor}</p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {aboutHighlights.map((item, i) => {
                const Icon = icons[i % icons.length]
                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -4 }}
                    className="glass cursor-hover rounded-2xl p-4 text-center transition-shadow hover:shadow-glow"
                  >
                    <Icon className="mx-auto mb-2 text-accent" size={20} />
                    <p className="text-xs font-semibold text-white/80">{item.title}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
