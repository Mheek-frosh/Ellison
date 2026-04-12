import { motion } from 'framer-motion'
import { siteConfig } from '../lib/config'

/**
 * Privacy Policy Page Component
 * Displays the privacy policy details and last updated date.
 */
export default function Privacy() {
  return (
    <>
      {/* Hero Section: Displays the page title with a dark background gradient */}
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center text-center text-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 100%), url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920')`,
          }}
        />
        <div className="relative z-10 px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-3xl md:text-4xl font-semibold"
          >
            Privacy <span className="text-accent">Policy</span>
          </motion.h1>
        </div>
      </section>

      {/* Content Section: Displays the last updated date and policy details */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-500 italic mb-8"
          >
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-serif text-xl font-semibold mb-3">Information We Collect</h2>
              <p className="text-gray-500">
                We collect information you provide when you contact us, book appointments, or use our services. This may
                include your name, email, phone number, and other details relevant to your inquiry.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold mb-3">How We Use Your Information</h2>
              <p className="text-gray-500">
                We use your information to respond to your requests, provide our services, and improve your experience.
                We do not sell your personal information to third parties.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold mb-3">Contact</h2>
              <p className="text-gray-500">
                For questions about this Privacy Policy, please contact us at{' '}
                <a href={`mailto:${siteConfig.email}`} className="text-accent hover:underline">
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
