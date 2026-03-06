import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { siteConfig } from '../lib/config'

const services = [
  { to: '/beauty-spa', label: 'Beauty Spa' },
  { to: '/mini-mart', label: 'Mini Mart' },
  { to: '/gym', label: 'Gym' },
  { to: '/real-estate', label: 'Real Estate' },
]

const company = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy', label: 'Privacy Policy' },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white pt-20 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <Link to="/" className="font-serif text-2xl font-semibold text-white block mb-4">
              {siteConfig.name}
            </Link>
            <p className="text-gray-400 text-sm mb-6">{siteConfig.tagline}</p>
            <div className="flex gap-4">
              {['FB', 'IG', 'TW'].map((s, i) => (
                <motion.a
                  key={s}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="text-gray-400 text-sm hover:text-accent"
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 text-sm hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-5">Company</h4>
            <ul className="space-y-3">
              {company.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 text-sm hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-5">Contact</h4>
            <p className="text-gray-400 text-sm mb-2">{siteConfig.address}</p>
            <p className="text-gray-400 text-sm mb-2">
              <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} className="hover:text-accent">
                {siteConfig.phone}
              </a>
            </p>
            <p className="text-gray-400 text-sm">
              <a href={`mailto:${siteConfig.email}`} className="hover:text-accent">
                {siteConfig.email}
              </a>
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-white/10 text-center"
        >
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
