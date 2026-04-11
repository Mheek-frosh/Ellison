import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

// Array containing the core values to be mapped over in the Values section
const values = [
  { title: 'Quality', desc: 'We never compromise on the quality of our services and products.', icon: '★' },
  { title: 'Community', desc: "We're committed to serving and strengthening our community.", icon: '♥' },
  { title: 'Innovation', desc: 'We continuously improve to bring you the best experience.', icon: '◆' },
]

// Array of milestones representing the timeline of the company
const milestones = [
  { year: '2015', title: 'Founded', desc: 'Ellison opened its doors in Wuye, Abuja.' },
  { year: '2018', title: 'Expanded', desc: 'Added Gym and Real Estate divisions.' },
  { year: '2022', title: 'Renewed', desc: 'Full renovation and new Mini Mart.' },
  { year: '2025', title: 'Today', desc: 'Your trusted lifestyle destination.' },
]

// Statistics to highlight company achievements
const stats = [
  { value: '10+', label: 'Years of Service' },
  { value: '5000+', label: 'Happy Clients' },
  { value: '50+', label: 'Team Members' },
  { value: '4', label: 'Services Under One Roof' },
]

// Framer motion variants for animating parent container lists sequentially
const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
// Framer motion variants for animating individual child elements
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

/**
 * About Page Component
 * Renders the about page with hero banner, company story, statistics, timeline, and values.
 */
export default function About() {
  return (
    <>
      {/* Hero Section: Displays the main title and introductory text with background image */}
      <section className="relative h-[50vh] min-h-[360px] flex items-center justify-center text-center text-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.5) 100%), url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920')`,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,10,0.6)_100%)]" />
        <div className="relative z-10 px-6 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-serif text-4xl md:text-6xl font-semibold"
          >
            About <span className="text-accent">Ellison</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-white/90 text-lg md:text-xl"
          >
            One place. Everything you need. Your lifestyle partner in the heart of Abuja.
          </motion.p>
        </div>
      </section>

      {/* Story + Image */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Our Story</span>
              <h2 className="font-serif text-3xl font-semibold text-ink">Where it all began</h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Ellison was founded with a simple vision: to bring the best of lifestyle under one roof. We believed
                you shouldn't have to travel across town for a spa treatment, groceries, a workout, or to find your
                dream home.
              </p>
              <p className="text-gray-500 text-lg leading-relaxed">
                From our Beauty Spa to our Mini Mart, Gym, and Real Estate division — we've created a destination where
                convenience meets quality. Whether you're here to relax, shop, train, or invest in property, Ellison is
                your lifestyle partner.
              </p>
              <Link
                to="/contact"
                className="inline-block mt-4 bg-accent text-ink font-semibold px-8 py-3 rounded-lg hover:bg-accent/90"
              >
                Get in Touch
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
                alt="Ellison team"
                className="rounded-2xl shadow-2xl w-full aspect-[4/3] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-accent text-ink p-6 rounded-2xl shadow-xl max-w-[200px]">
                <p className="font-serif text-3xl font-semibold">10+</p>
                <p className="text-sm mt-1">Years in Abuja</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-ink text-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-4xl md:text-5xl font-semibold text-accent">{s.value}</p>
                <p className="text-gray-400 mt-2">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Our Journey</span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-3">Milestones</h2>
          </motion.div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-8">
            {milestones.map((m) => (
              <motion.div
                key={m.year}
                variants={item}
                className="flex gap-8 items-start"
              >
                <span className="font-serif text-2xl font-semibold text-accent min-w-[80px]">{m.year}</span>
                <div className="flex-1 pb-8 border-b border-gray-200 last:border-0">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-2">{m.title}</h3>
                  <p className="text-gray-500">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">What We Stand For</span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-3">Our Values</h2>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={item}
                whileHover={{ y: -6 }}
                className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100"
              >
                <span className="text-4xl text-accent block mb-6">{v.icon}</span>
                <h3 className="font-serif text-xl font-semibold text-ink mb-4">{v.title}</h3>
                <p className="text-gray-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
