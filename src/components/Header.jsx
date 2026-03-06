import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../lib/config'

const servicesDropdown = [
  { to: '/beauty-spa', label: 'Beauty Spa', icon: '✨' },
  { to: '/mini-mart', label: 'Mini Mart', icon: '🛒' },
  { to: '/gym', label: 'Gym', icon: '💪' },
  { to: '/real-estate', label: 'Real Estate', icon: '🏠' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()
  const isServicePage = servicesDropdown.some((s) => location.pathname === s.to)

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            to="/"
            className="font-serif text-xl lg:text-2xl font-semibold text-ink tracking-tight flex-shrink-0"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-accent bg-accent/5' : 'text-inksoft hover:text-ink hover:bg-gray-50'}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-accent bg-accent/5' : 'text-inksoft hover:text-ink hover:bg-gray-50'}`
              }
            >
              About Us
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isServicePage ? 'text-accent bg-accent/5' : 'text-inksoft hover:text-ink hover:bg-gray-50'
                }`}
              >
                Services
                <motion.span animate={{ rotate: servicesOpen ? 180 : 0 }} className="text-xs">▼</motion.span>
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-1 py-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
                  >
                    {servicesDropdown.map(({ to, label, icon }) => (
                      <Link
                        key={to}
                        to={to}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-inksoft hover:bg-accent/5 hover:text-accent transition-colors"
                      >
                        <span className="text-lg">{icon}</span>
                        {label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/contact"
              className="ml-2 px-5 py-2.5 bg-ink text-white text-sm font-semibold rounded-lg hover:bg-accent hover:text-ink transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile menu button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col justify-center w-10 h-10 p-2"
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
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <nav className="py-4 px-4 space-y-1">
              <NavLink
                to="/"
                end
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg font-medium ${isActive ? 'text-accent bg-accent/10' : 'text-ink'}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg font-medium ${isActive ? 'text-accent bg-accent/10' : 'text-ink'}`
                }
              >
                About Us
              </NavLink>
              <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Services
              </div>
              {servicesDropdown.map(({ to, label, icon }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
                    location.pathname === to ? 'text-accent bg-accent/10 font-medium' : 'text-ink'
                  }`}
                >
                  <span className="text-lg">{icon}</span>
                  {label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="block mx-4 mt-4 py-3 bg-ink text-white text-center rounded-lg font-semibold"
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
