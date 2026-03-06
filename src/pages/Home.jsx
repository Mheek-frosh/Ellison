import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HeroCarousel from '../components/HeroCarousel'

const services = [
  { icon: '✨', title: 'Beauty Spa', desc: 'Facial treatments, massages, body wraps & wellness rituals', to: '/beauty-spa' },
  { icon: '🛒', title: 'Mini Mart', desc: 'Fresh produce, daily essentials & convenience items', to: '/mini-mart' },
  { icon: '💪', title: 'Gym', desc: 'Fitness equipment, classes & personal training', to: '/gym' },
  { icon: '🏠', title: 'Real Estate', desc: 'Buy, sell & rent premium properties', to: '/real-estate' },
]

const features = [
  { num: '01', title: 'Convenience', desc: 'Spa, shop, workout, and find your home — all in one place' },
  { num: '02', title: 'Quality', desc: 'Premium services and products you can trust' },
  { num: '03', title: 'Community', desc: 'Your neighborhood lifestyle hub' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export default function Home() {
  return (
    <>
      <HeroCarousel />

      {/* Services */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">What We Offer</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink mt-3 mb-4">
              Four Pillars of <span className="text-accent">Lifestyle</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">At Ellison, we bring together everything you need under one roof</p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((s) => (
              <motion.div variants={item} key={s.title}>
                <Link
                  to={s.to}
                  className="block bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 border border-transparent hover:border-accent/20 transition-all duration-300 text-center group"
                >
                  <span className="text-4xl block mb-5 group-hover:scale-110 transition-transform">{s.icon}</span>
                  <h3 className="font-serif text-xl font-semibold mb-2 text-ink">{s.title}</h3>
                  <p className="text-gray-500 text-sm">{s.desc}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Promo */}
      <section className="py-16 px-6 bg-ink">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-inksoft/80 border border-accent/30 rounded-2xl p-10 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-white mb-3">New Member Special</h2>
              <p className="text-gray-400 mb-6">Get 1 month free when you sign up for Gym + Spa combo. Limited time only.</p>
              <Link
                to="/contact"
                className="inline-block bg-white text-ink font-semibold px-6 py-3 rounded hover:bg-gray-100"
              >
                Claim Offer
              </Link>
            </div>
            <motion.div
              animate={{ scale: [1, 1.08, 1], rotate: [0, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="bg-accent text-ink font-bold text-2xl px-8 py-4 rounded-lg min-w-[140px] text-center"
            >
              20% OFF
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Why Ellison</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink mt-3">
              One Stop, <span className="text-accent">Everything</span>
            </h2>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {features.map((f) => (
              <motion.div
                variants={item}
                key={f.num}
                whileHover={{ y: -4 }}
                className="p-8 rounded-xl bg-cream hover:bg-accent/10 transition-colors"
              >
                <span className="text-accent text-sm font-semibold tracking-wider">{f.num}</span>
                <h4 className="font-serif text-xl font-semibold mt-4 mb-2">{f.title}</h4>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-ink text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
            Ready to Experience <span className="text-accent">Ellison</span>?
          </h2>
          <p className="text-white/80 mb-8">Visit us today or get in touch for more information</p>
          <Link
            to="/contact"
            className="inline-block bg-accent text-ink font-semibold px-10 py-4 rounded hover:bg-white transition-colors"
          >
            Contact Us
          </Link>
        </motion.div>
      </section>
    </>
  )
}
