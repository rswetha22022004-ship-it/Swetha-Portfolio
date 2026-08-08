import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiDownload, FiArrowRight, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import ParticlesBackground from './ParticlesBackground'
import profileImg from '../assets/profile.jpg'
import { profile, typingRoles } from '../data/portfolioData'

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 -z-10 bg-grid-glow" />
      <div className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-primary/30 blur-[100px] animate-pulse-glow" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-accent/20 blur-[110px] animate-pulse-glow" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-white/70">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
</span>
            {profile.status}
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>

          <div className="mt-4 h-10 font-display text-2xl font-semibold text-white/85 sm:text-3xl">
            <TypeAnimation
              sequence={typingRoles}
              wrapper="span"
              speed={45}
              repeat={Infinity}
              className="gradient-text"
            />
          </div>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/60">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.resumeFile} download className="cursor-hover btn-primary flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white">
              <FiDownload /> Download Resume
            </a>
            <button onClick={() => scrollTo('projects')} className="cursor-hover btn-outline flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white/90">
              View Projects <FiArrowRight />
            </button>
            <button onClick={() => scrollTo('contact')} className="cursor-hover flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white/70 hover:text-white">
              <FiMail /> Contact Me
            </button>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span className="text-xs uppercase tracking-[0.25em] text-white/40">Find me</span>
            <div className="h-px w-10 bg-white/15" />
            <a href={profile.github} target="_blank" rel="noreferrer" className="cursor-hover text-white/60 hover:text-white"><FiGithub size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="cursor-hover text-white/60 hover:text-white"><FiLinkedin size={18} /></a>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative mx-auto flex h-[380px] w-[380px] items-center justify-center sm:h-[440px] sm:w-[440px]"
        >
          <div className="absolute inset-0">
            <ParticlesBackground />
          </div>

          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
<div className="absolute -inset-6 rounded-2xl bg-gradient-to-tr from-primary via-secondary to-accent opacity-60 blur-2xl animate-pulse-glow" />
            <div className="glass-strong relative rounded-2xl p-3 shadow-glow-lg">
              <div className="relative h-64 w-64 overflow-hidden rounded-2xl ring-4 ring-primary/60 sm:h-80 sm:w-80">
                <img
                  src={profileImg}
                  alt="Swetha R — Python Full Stack Developer"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20" />
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 -z-10"
          >
            <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-glow" />
            <div className="absolute bottom-4 left-4 h-2 w-2 rounded-full bg-secondary shadow-glow" />
            <div className="absolute right-2 top-1/3 h-2.5 w-2.5 rounded-full bg-primary shadow-glow" />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40"
      >
        <div className="h-9 w-5 rounded-full border border-white/25 p-1">
          <div className="h-1.5 w-1.5 rounded-full bg-white/60" />
        </div>
      </motion.div>
    </section>
  )
}
