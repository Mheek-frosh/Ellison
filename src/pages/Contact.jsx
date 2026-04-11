import { useState } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../lib/config'

/**
 * Contact Page Component
 * Displays a contact form, google maps iframe, and company contact information.
 */
export default function Contact() {
  // State for tracking form input fields
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  // State for tracking form submission status ('sending', 'success', or null)
  const [status, setStatus] = useState(null)

  /**
   * Handles contact form submission
   * Mocks a network request by waiting 800ms before displaying success status
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => {
      setStatus('success')
      // Reset form fields after successful submission
      setForm({ name: '', email: '', phone: '', service: '', message: '' })
    }, 800)
  }

  /**
   * Updates form state upon user input changes
   */
  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  // Google Maps embed URL with a dynamic query driven by site configuration
  const mapUrl = `https://maps.google.com/maps?q=${siteConfig.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`

  return (
    <>
      {/* Hero Section: Header displaying the page title and background image */}
      <section className="relative h-[45vh] min-h-[320px] flex items-center justify-center text-center text-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.6) 100%), url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920')`,
          }}
        />
        <div className="relative z-10 px-6 max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl font-semibold"
          >
            Contact <span className="text-accent">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-white/90 text-lg"
          >
            We'd love to hear from you. Visit us at Barumark Estate or get in touch.
          </motion.p>
        </div>
      </section>

      {/* Map + Form Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-xl mb-16 border border-gray-100"
          >
            <div className="aspect-[21/9] md:aspect-[3/1] w-full">
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ellison Location - Barumark Estate, Wuye, Abuja"
                className="w-full h-full"
              />
            </div>
            <div className="bg-ink px-6 py-4 flex items-center justify-between flex-wrap gap-4">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 hover:text-accent font-medium transition-colors"
              >
                📍 {siteConfig.address}
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-semibold text-sm hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_400px] gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="font-serif text-2xl lg:text-3xl font-semibold mb-2">Send a Message</h2>
              <p className="text-gray-500 mb-8">Fill out the form and we'll get back to you within 24 hours.</p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Service Interested In</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    >
                      <option value="">Select...</option>
                      <option value="beauty-spa">Beauty Spa</option>
                      <option value="mini-mart">Mini Mart</option>
                      <option value="gym">Gym</option>
                      <option value="real-estate">Real Estate</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none resize-y min-h-[140px] transition-all"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-accent text-ink font-semibold px-10 py-4 rounded-lg hover:bg-accent/90 disabled:opacity-70 transition-colors"
                >
                  {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent! ✓' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="bg-cream rounded-2xl p-8">
                <h3 className="font-serif text-xl font-semibold mb-6">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <span className="text-2xl">📍</span>
                    <div>
                      <p className="font-medium text-ink">Visit Us</p>
                      <p className="text-gray-500 mt-1">{siteConfig.address}</p>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent text-sm font-medium mt-1 inline-block hover:underline"
                      >
                        Get directions
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-2xl">📞</span>
                    <div>
                      <p className="font-medium text-ink">Call Us</p>
                      <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} className="text-gray-500 hover:text-accent mt-1 block">
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-2xl">✉️</span>
                    <div>
                      <p className="font-medium text-ink">Email Us</p>
                      <a href={`mailto:${siteConfig.email}`} className="text-gray-500 hover:text-accent mt-1 block">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-ink text-white rounded-2xl p-8">
                <h3 className="font-serif text-xl font-semibold mb-4">Hours</h3>
                <p className="text-gray-400 mb-2">Mon - Fri: 8:00 AM - 8:00 PM</p>
                <p className="text-gray-400">Sat - Sun: 9:00 AM - 6:00 PM</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
