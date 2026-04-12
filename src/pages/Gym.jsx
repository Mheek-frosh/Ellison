import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'

// Array containing the various facilities and services offered at the Gym
const facilities = [
  {
    title: 'Cardio Zone',
    desc: 'Treadmills, ellipticals, bikes and rowing machines for your cardio workout.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
  },
  {
    title: 'Strength Training',
    desc: 'Free weights, machines and functional equipment for muscle building.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600',
  },
  {
    title: 'Group Classes',
    desc: 'Yoga, HIIT, spinning, Zumba and more. Check our class schedule.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600',
  },
  {
    title: 'Personal Training',
    desc: 'One-on-one sessions with certified trainers for customized programs.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600',
  },
]

// Array defining the weekly group class schedule and timings
const classes = [
  { name: 'Morning Yoga', time: '6:00 AM', days: 'Mon, Wed, Fri' },
  { name: 'HIIT', time: '5:30 PM', days: 'Tue, Thu' },
  { name: 'Spinning', time: '7:00 AM', days: 'Sat' },
  { name: 'Zumba', time: '6:00 PM', days: 'Wed, Fri' },
]

// Constant defining the operational hours of the Gym
const hours = ['Mon - Fri: 5:30 AM - 10:00 PM', 'Sat - Sun: 7:00 AM - 8:00 PM']

// Framer motion variants for staggering the list of facilities horizontally
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
// Framer motion variants for animating individual facility cards smoothly
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

/**
 * Gym Page Component
 * Renders the Gym sub-page including hero header, facilities, class schedule, and gym hours.
 */
export default function Gym() {
  return (
    <>
      <PageHero
        title="Gym &"
        accent="Fitness"
        subtitle="Train harder. Live stronger."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920"
      />

      {/* Hero Image + Intro */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-3xl overflow-hidden aspect-[21/9] min-h-[300px] mb-16"
          >
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600"
              alt="Gym"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">State-of-the-art facilities</h2>
              <p className="text-white/90 text-lg max-w-2xl">
                From cardio to strength training, group classes to personal training — Ellison Gym has everything you need to reach your fitness goals.
              </p>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Train With Us</span>
              <h2 className="font-serif text-3xl font-semibold text-ink mt-3 mb-6">Your fitness journey starts here</h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Located in Barumark Estate, our gym features modern equipment, certified trainers, and a community of
                fitness enthusiasts. Whether you're a beginner or a pro, we've got you covered.
              </p>
              <Link to="/contact" className="inline-block bg-accent text-ink font-semibold px-8 py-3 rounded-lg hover:bg-accent/90">
                Get Membership
              </Link>
            </div>
            <div className="bg-ink text-white rounded-2xl p-8 md:p-10">
              <h3 className="font-serif text-2xl font-semibold mb-6">New Member Deal</h3>
              <p className="text-gray-400 mb-6">First month 50% off. No sign-up fee.</p>
              <Link
                to="/contact"
                className="inline-block border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-ink transition-colors"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 px-6 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Facilities</span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-3">What We Offer</h2>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {facilities.map((f) => (
              <motion.div
                key={f.title}
                variants={item}
                className="bg-white rounded-2xl overflow-hidden shadow-lg group"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-2xl font-semibold text-ink mb-3">{f.title}</h3>
                  <p className="text-gray-500 text-lg">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Class Schedule + Hours */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-cream rounded-2xl p-10"
            >
              <h3 className="font-serif text-2xl font-semibold mb-8">Group Class Schedule</h3>
              <div className="space-y-6">
                {classes.map((c) => (
                  <div key={c.name} className="flex items-center justify-between py-4 border-b border-gray-200 last:border-0">
                    <div>
                      <p className="font-semibold text-ink">{c.name}</p>
                      <p className="text-gray-500 text-sm">{c.days}</p>
                    </div>
                    <span className="text-accent font-semibold">{c.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-ink text-white rounded-2xl p-10"
            >
              <h3 className="font-serif text-2xl font-semibold mb-6">Gym Hours</h3>
              {hours.map((line, i) => (
                <p key={i} className="text-gray-400 text-lg mb-3">{line}</p>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
