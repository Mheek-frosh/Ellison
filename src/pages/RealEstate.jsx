import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'

/**
 * Array of real estate services offered.
 * Each object contains details for a specific service including title, description, image, and icon.
 */
const services = [
  {
    title: 'Buy',
    desc: 'Browse residential and commercial listings. We help you find the perfect property.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600',
    icon: '🏠',
  },
  {
    title: 'Sell',
    desc: 'Expert valuation, marketing and negotiation for the best sale price.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600',
    icon: '📈',
  },
  {
    title: 'Rent',
    desc: 'Apartment and house rentals. Tenant and landlord representation.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600',
    icon: '🔑',
  },
  {
    title: 'Property Management',
    desc: 'Full-service management for landlords. Maintenance, leasing and more.',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600',
    icon: '⚙️',
  },
]

/**
 * Array of featured real estate locations.
 * Highlights key areas with names, descriptions, and visuals.
 */
const featuredAreas = [
  { name: 'Barumark Estate', desc: 'Where Ellison calls home', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400' },
  { name: 'Wuye District', desc: 'Prime Abuja location', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400' },
  { name: 'Abuja Metro', desc: 'City-wide coverage', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400' },
]

/**
 * Business operating hours across the week.
 */
const hours = ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM']

/**
 * Framer Motion animation variants for staggered container animations.
 */
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }

/**
 * Framer Motion animation variants for individual child items.
 */
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

/**
 * RealEstate Page Component
 * 
 * Renders the primary real estate page displaying company services,
 * highlighted properties/areas, and call-to-action sections.
 * Utilizes framer-motion components for scroll entry animations.
 * 
 * @returns {JSX.Element} The rendered Real Estate page layout
 */
export default function RealEstate() {
  return (
    <>
      <PageHero
        title="Real"
        accent="Estate"
        subtitle="Find your dream home. Sell with confidence."
        image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920"
      />

      {/* Intro */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
                alt="Real Estate"
                className="rounded-2xl shadow-xl w-full aspect-[4/3] object-cover"
              />
            </div>
            <div>
              <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Ellison Real Estate</span>
              <h2 className="font-serif text-3xl font-semibold text-ink mt-3 mb-6">Your trusted partner in Abuja property</h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Whether you're buying, selling, or renting, Ellison Real Estate offers expert guidance with deep
                local knowledge. Based in Barumark Estate, Wuye — we help you find the right property or the right buyer.
              </p>
              <Link to="/contact" className="inline-block bg-accent text-ink font-semibold px-8 py-3 rounded-lg hover:bg-accent/90">
                Inquire Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">What We Do</span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-3">Our Services</h2>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((s) => (
              <motion.div
                key={s.title}
                variants={item}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 text-3xl bg-white/90 rounded-lg px-2 py-1">{s.icon}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Areas */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Areas We Cover</span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-3">Featured Areas</h2>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {featuredAreas.map((a) => (
              <motion.div
                key={a.name}
                variants={item}
                className="rounded-2xl overflow-hidden shadow-lg group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-white p-6 border-t-4 border-accent">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-2">{a.name}</h3>
                  <p className="text-gray-500">{a.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA + Hours */}
      <section className="py-20 px-6 bg-ink text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-semibold mb-4">Free Property Valuation</h2>
              <p className="text-gray-400 text-lg mb-6">Get a no-obligation property valuation today.</p>
              <Link
                to="/contact"
                className="inline-block bg-accent text-ink font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-ink"
              >
                Book Consultation
              </Link>
            </div>
            <div className="bg-white/5 rounded-2xl p-8">
              <h3 className="font-serif text-xl font-semibold mb-6">Office Hours</h3>
              {hours.map((line, i) => (
                <p key={i} className="text-gray-400 mb-3">{line}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
