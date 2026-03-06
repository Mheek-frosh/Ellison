import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const STORAGE_KEY = 'ellison_promo_closed'

export default function PromoBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) setVisible(true)
  }, [])

  const close = () => {
    setVisible(false)
    localStorage.setItem(STORAGE_KEY, '1')
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-ink text-white text-center py-3 px-6 relative overflow-hidden"
        >
          <p className="text-sm md:text-base">
            ✨ Grand Opening Special: 20% off all services this month!{' '}
            <Link to="/contact" className="text-accent font-semibold underline ml-1">
              Book Now
            </Link>
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={close}
            aria-label="Close banner"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xl opacity-80 hover:opacity-100"
          >
            ×
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
