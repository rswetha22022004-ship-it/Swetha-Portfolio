import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import { navLinks, profile } from '../data/portfolioData'

export default function Navbar({ theme, toggleTheme }) {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-[80] transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 transition-all duration-300 ${
          scrolled ? 'glass-strong py-2.5 shadow-card' : 'py-1'
        }`}
      >
        <button onClick={() => scrollTo('home')} className="font-display text-xl font-bold tracking-tight cursor-hover">
          <span className="gradient-text">Swetha</span>
          <span className="text-white/80 dark:text-white/80"> R</span>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className={`cursor-hover relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active === link.href ? 'text-white' : 'text-white/55 hover:text-white/90'
              }`}
            >
              {active === link.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/80 to-secondary/80"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumeFile}
            download
          >
            
          </a>
          {/* <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="cursor-hover grid h-9 w-9 place-items-center rounded-full glass text-white/80 hover:text-white"
          >
            {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="cursor-hover grid h-9 w-9 place-items-center rounded-full glass text-white/80 lg:hidden"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button> */}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl glass-strong lg:hidden"
          >
            <div className="flex flex-col p-3">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`rounded-xl px-4 py-3 text-left text-sm font-medium ${
                    active === link.href ? 'bg-primary/20 text-white' : 'text-white/70'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <a href={profile.resumeFile} download className="btn-primary mt-2 rounded-xl px-4 py-3 text-center text-sm font-semibold text-white">
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
