import { motion, AnimatePresence } from 'framer-motion'
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi'

export default function Toast({ show, message, type = 'success' }) {
  const isError = type === 'error'
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 30, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 30, x: '-50%' }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-8 left-1/2 z-[150] flex items-center gap-3 rounded-2xl glass-strong px-5 py-3.5 shadow-glow-lg"
        >
          {isError ? (
            <FiAlertCircle className="text-red-400" size={20} />
          ) : (
            <FiCheckCircle className="text-accent" size={20} />
          )}
          <span className="text-sm font-medium text-white">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
