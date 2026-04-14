import { useState } from 'react'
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
 * Array of featured individual properties.
 */
const featuredProperties = [
  { id: 1, title: 'Luxury Villa', location: 'Maitama, Abuja', price: '₦450,000,000', beds: 5, baths: 6, sqft: '6,200', image: 'https://images.unsplash.com/photo-1613490900234-fc0b38c03799?w=600' },
  { id: 2, title: 'Modern Apartment', location: 'Wuse 2, Abuja', price: '₦120,000,000', beds: 3, baths: 3, sqft: '2,400', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600' },
  { id: 3, title: 'Cozy Duplex', location: 'Gwarinpa, Abuja', price: '₦85,000,000', beds: 4, baths: 4, sqft: '3,100', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600' },
]

/**
 * Array of client testimonials.
 */
const testimonials = [
  { id: 1, name: 'Chukwudi N.', role: 'Home Buyer', text: 'Ellison made finding my dream home in Wuye completely stress-free. Highly recommended!' },
  { id: 2, name: 'Amina S.', role: 'Property Investor', text: 'The property management service is top-notch. I never have to worry about my tenants.' },
  { id: 3, name: 'David O.', role: 'Home Seller', text: 'They sold my house in Maitama within weeks for a great price.' },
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
  const [searchQuery, setSearchQuery] = useState('')
  const [propertyType, setPropertyType] = useState('All')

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

      {/* Property Search Bar */}
      <section className="py-8 px-6 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by location or property name..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select 
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent bg-white"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Buy">For Sale</option>
            <option value="Rent">For Rent</option>
          </select>
          <button className="bg-accent text-ink font-semibold px-8 py-3 rounded-lg hover:bg-accent/90">
            Search
          </button>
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

      {/* Featured Properties */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Exclusive Listings</span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-3">Featured Properties</h2>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {featuredProperties.map((p) => (
              <motion.div
                key={p.id}
                variants={item}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-ink text-white font-semibold px-3 py-1 rounded-full text-sm">
                    {p.price}
                  </div>
                </div>
                <div className="p-6 border-b border-gray-100">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-1">{p.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">📍 {p.location}</p>
                  <div className="flex justify-between text-gray-500 text-sm">
                    <span>🛏️ {p.beds} Beds</span>
                    <span>🛁 {p.baths} Baths</span>
                    <span>📐 {p.sqft} sqft</span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 text-center">
                  <Link to="/contact" className="text-accent font-semibold hover:text-ink transition-colors">
                    View Details →
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Areas */}
      <section className="py-20 px-6 bg-cream">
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

      {/* Client Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">What People Say</span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-3">Client Testimonials</h2>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                variants={item}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 relative"
              >
                <div className="text-accent text-4xl mb-4">"</div>
                <p className="text-gray-600 mb-6 italic">"{t.text}"</p>
                <div>
                  <h4 className="font-serif font-semibold text-ink">{t.name}</h4>
                  <p className="text-gray-400 text-sm">{t.role}</p>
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
