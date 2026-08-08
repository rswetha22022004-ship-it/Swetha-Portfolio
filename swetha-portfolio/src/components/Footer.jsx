import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiHeart } from 'react-icons/fi'
import { profile } from '../data/portfolioData'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/8 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 sm:flex-row sm:justify-between">
        <p className="flex items-center gap-1.5 text-sm text-white/45">
        </p>

        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" className="cursor-hover text-white/50 hover:text-white"><FiGithub size={16} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="cursor-hover text-white/50 hover:text-white"><FiLinkedin size={16} /></a>
          <a href={`mailto:${profile.email}`} className="cursor-hover text-white/50 hover:text-white"><FiMail size={16} /></a>
        </div>

        <p className="text-xs text-white/30">© {new Date().getFullYear()} Swetha R. All rights reserved.</p>
      </div>

      <motion.button
        whileHover={{ y: -3 }}
        onClick={scrollTop}
        aria-label="Back to top"
        className="cursor-hover glass shadow-glow fixed bottom-8 right-8 z-[70] grid h-11 w-11 place-items-center rounded-full text-white/80 hover:text-white"
      >
        <FiArrowUp size={18} />
      </motion.button>
    </footer>
  )
}
