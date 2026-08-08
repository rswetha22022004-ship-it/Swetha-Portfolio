import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <motion.div
            className="relative h-20 w-20"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
          >
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-secondary border-b-accent" />
          </motion.div>
          <motion.p
            className="mt-6 font-mono text-sm tracking-[0.3em] text-white/60"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            LOADING PORTFOLIO
          </motion.p>
          <motion.h2 className="mt-2 font-display text-2xl font-bold gradient-text">
            Swetha R
          </motion.h2>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
