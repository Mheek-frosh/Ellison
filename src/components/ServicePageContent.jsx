import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const stagger = { show: { transition: { staggerChildren: 0.08 } } }
const itemAnim = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }

export default function ServicePageContent({ sectionTitle = 'Our Services', services, ctaText, ctaLink, hours, sidebarCta }) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_320px] gap-12">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-2xl font-semibold mb-8"
            >
              {sectionTitle}
            </motion.h2>
            <motion.ul variants={stagger} initial="hidden" animate="show" className="space-y-0 divide-y divide-gray-200">
              {services.map((s, i) => (
                <motion.li key={i} variants={itemAnim} className="py-6">
                  <h3 className="font-serif text-lg font-semibold mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm">{s.desc}</p>
                </motion.li>
              ))}
            </motion.ul>
            {ctaText && ctaLink && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8"
              >
                <Link
                  to={ctaLink}
                  className="inline-block bg-accent text-ink font-semibold px-8 py-3 rounded hover:bg-accent/90"
                >
                  {ctaText}
                </Link>
              </motion.div>
            )}
          </div>
          <aside className="space-y-6">
            {hours && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white p-7 rounded-xl shadow-md"
              >
                <h3 className="font-serif text-lg font-semibold mb-4">Hours</h3>
                {hours.map((line, i) => (
                  <p key={i} className="text-gray-500 text-sm mb-2">{line}</p>
                ))}
              </motion.div>
            )}
            {sidebarCta && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-ink text-white p-7 rounded-xl"
              >
                <h3 className="font-serif text-lg font-semibold mb-2">{sidebarCta.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{sidebarCta.desc}</p>
                <Link
                  to={sidebarCta.link || '/contact'}
                  className="inline-block border border-white px-5 py-2 rounded text-sm font-medium hover:bg-white hover:text-ink transition-colors"
                >
                  {sidebarCta.btn}
                </Link>
              </motion.div>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
