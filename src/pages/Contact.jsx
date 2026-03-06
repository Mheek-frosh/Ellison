import { useState } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../lib/config'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => {
      setStatus('success')
      setForm({ name: '', email: '', phone: '', service: '', message: '' })
    }, 800)
  }

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  return (
    <>
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center text-center text-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 100%), url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920')`,
          }}
        />
        <div className="relative z-10 px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-3xl md:text-4xl font-semibold"
          >
            Contact <span className="text-accent">Us</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-2 text-white/90">
            We'd love to hear from you
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_360px] gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-serif text-2xl font-semibold mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded focus:border-accent focus:ring-1 focus:ring-accent outline-none"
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
                    className="w-full px-4 py-3 border border-gray-200 rounded focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Service Interested In</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                  >
                    <option value="">Select...</option>
                    <option value="beauty-spa">Beauty Spa</option>
                    <option value="mini-mart">Mini Mart</option>
                    <option value="gym">Gym</option>
                    <option value="real-estate">Real Estate</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-200 rounded focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y min-h-[120px]"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-accent text-ink font-semibold px-8 py-3 rounded hover:bg-accent/90 disabled:opacity-70"
                >
                  {status === 'sending' ? 'Sending...' : status === 'success' ? 'Sent! ✓' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-serif text-lg font-semibold mb-3">Visit Us</h3>
                <p className="text-gray-500">{siteConfig.address}</p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold mb-3">Call Us</h3>
                <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} className="text-ink hover:text-accent">
                  {siteConfig.phone}
                </a>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold mb-3">Email Us</h3>
                <a href={`mailto:${siteConfig.email}`} className="text-ink hover:text-accent">
                  {siteConfig.email}
                </a>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold mb-3">Hours</h3>
                <p className="text-gray-500">Mon - Fri: 8:00 AM - 8:00 PM</p>
                <p className="text-gray-500">Sat - Sun: 9:00 AM - 6:00 PM</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
