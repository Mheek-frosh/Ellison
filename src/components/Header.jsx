import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../lib/config'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/beauty-spa', label: 'Beauty Spa' },
  { to: '/mini-mart', label: 'Mini Mart' },
  { to: '/gym', label: 'Gym' },
  { to: '/real-estate', label: 'Real Estate' },
  { to: '/about', label: 'About' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white shadow-sm"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl font-semibold text-ink tracking-wide">
          {siteConfig.name}
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `font-medium text-sm transition-colors hover:text-accent ${isActive ? 'text-accent' : 'text-inksoft'}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="bg-ink text-white px-5 py-2.5 rounded text-sm font-semibold hover:bg-accent hover:text-ink transition-colors"
          >
            Contact
          </Link>
        </nav>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col justify-center w-10 h-10"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-ink origin-center"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-ink mt-1.5"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-ink mt-1.5 origin-center"
          />
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <nav className="flex flex-col p-6 gap-2">
              {navItems.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `py-4 border-b border-gray-100 font-medium ${isActive ? 'text-accent' : 'text-ink'}`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 py-3 bg-ink text-white text-center rounded font-semibold"
              >
                Contact
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
