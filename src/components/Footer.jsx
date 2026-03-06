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
            <div className="flex gap-3">
              <motion.a
                href={siteConfig.social?.facebook || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                whileHover={{ scale: 1.15 }}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-accent hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </motion.a>
              <motion.a
                href={siteConfig.social?.instagram || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                whileHover={{ scale: 1.15 }}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-accent hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.067-.06-1.407-.06-4.123v-.08c0-2.643.012-2.987.06-4.043.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm0 2.225h-.63c-2.006 0-2.584.008-3.636.048-1.016.04-1.566.174-2.013.393a2.668 2.668 0 00-.991.783 2.668 2.668 0 00-.783.991c-.219.447-.354.997-.393 2.013-.04 1.052-.048 1.63-.048 3.636v.63c0 2.006.008 2.584.048 3.636.04 1.016.174 1.566.393 2.013.168.324.4.557.723.723.447.219.997.354 2.013.393 1.052.04 1.63.048 3.636.048h.63c2.006 0 2.584-.008 3.636-.048 1.016-.04 1.566-.174 2.013-.393a2.668 2.668 0 00.783-.723c.219-.447.354-.997.393-2.013.04-1.052.048-1.63.048-3.636v-.63c0-2.006-.008-2.584-.048-3.636-.04-1.016-.174-1.566-.393-2.013a2.668 2.668 0 00-.723-.723c-.447-.219-.997-.354-2.013-.393-1.052-.04-1.63-.048-3.636-.048zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
              </motion.a>
              <motion.a
                href={siteConfig.social?.twitter || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                whileHover={{ scale: 1.15 }}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-accent hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </motion.a>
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
