import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HeroCarousel from '../components/HeroCarousel'

const services = [
  { icon: '✨', title: 'Beauty Spa', desc: 'Facial treatments, massages, body wraps & wellness rituals', to: '/beauty-spa', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600' },
  { icon: '🛒', title: 'Mini Mart', desc: 'Fresh produce, daily essentials & convenience items', to: '/mini-mart', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600' },
  { icon: '💪', title: 'Gym', desc: 'Fitness equipment, classes & personal training', to: '/gym', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600' },
  { icon: '🏠', title: 'Real Estate', desc: 'Buy, sell & rent premium properties', to: '/real-estate', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600' },
]

const features = [
  { num: '01', title: 'Convenience', desc: 'Spa, shop, workout, and find your home — all in one place', icon: '⚡' },
  { num: '02', title: 'Quality', desc: 'Premium services and products you can trust', icon: '★' },
  { num: '03', title: 'Community', desc: 'Your neighborhood lifestyle hub', icon: '♥' },
]

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '4', label: 'Services' },
  { value: '5000+', label: 'Happy Clients' },
  { value: '1', label: 'Location' },
]

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

export default function Home() {
  return (
    <>
      <HeroCarousel />

      {/* Stats Banner */}
      <section className="py-12 bg-ink text-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-3xl md:text-4xl font-semibold text-accent">{s.value}</p>
                <p className="text-gray-400 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services - Card with images */}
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
                  className="block bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 text-3xl">{s.icon}</span>
                    <h3 className="absolute bottom-4 left-4 right-4 font-serif text-xl font-semibold text-white">{s.title}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-500 text-sm">{s.desc}</p>
                    <span className="inline-block mt-3 text-accent font-semibold text-sm group-hover:translate-x-1 transition-transform">
                      Learn more →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Promo */}
      <section className="py-20 px-6 bg-ink">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-br from-inksoft/90 to-ink border border-accent/30 rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="font-serif text-2xl md:text-4xl text-white mb-3">New Member Special</h2>
              <p className="text-gray-400 text-lg mb-6 max-w-xl">Get 1 month free when you sign up for Gym + Spa combo. Limited time only.</p>
              <Link
                to="/contact"
                className="inline-block bg-white text-ink font-semibold px-8 py-4 rounded-lg hover:bg-accent hover:text-ink transition-colors"
              >
                Claim Offer
              </Link>
            </div>
            <motion.div
              animate={{ scale: [1, 1.08, 1], rotate: [0, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="relative z-10 bg-accent text-ink font-bold text-3xl px-10 py-5 rounded-2xl min-w-[160px] text-center"
            >
              20% OFF
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-cream">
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
                whileHover={{ y: -8, scale: 1.02 }}
                className="p-10 rounded-2xl bg-white shadow-md hover:shadow-xl border border-gray-100 transition-shadow"
              >
                <span className="text-3xl mb-4 block">{f.icon}</span>
                <span className="text-accent text-sm font-semibold tracking-wider">{f.num}</span>
                <h4 className="font-serif text-xl font-semibold mt-4 mb-3">{f.title}</h4>
                <p className="text-gray-500">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-ink text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920')] opacity-10 bg-cover bg-center" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-4">
            Ready to Experience <span className="text-accent">Ellison</span>?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">Visit us at Barumark Estate, Wuye, Abuja — or get in touch for more information</p>
          <Link
            to="/contact"
            className="inline-block bg-accent text-ink font-semibold px-12 py-4 rounded-lg hover:bg-white transition-colors"
          >
            Contact Us
          </Link>
        </motion.div>
      </section>
    </>
  )
}
