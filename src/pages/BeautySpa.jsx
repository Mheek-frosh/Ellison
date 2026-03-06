import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'

const treatments = [
  { title: 'Facial Treatments', desc: 'Custom facials, deep cleansing, anti-aging & hydrating treatments using premium products.', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600', icon: '✨' },
  { title: 'Body Massage', desc: 'Swedish, deep tissue, hot stone & aromatherapy massages for total relaxation.', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600', icon: '🌸' },
  { title: 'Body Wraps & Scrubs', desc: 'Detoxifying wraps, exfoliating scrubs & body polishing for smooth, glowing skin.', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600', icon: '🧖‍♀️' },
  { title: 'Manicure & Pedicure', desc: 'Classic and gel manicures, spa pedicures with premium nail care.', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600', icon: '💅' },
]

const hours = ['Mon - Fri: 9:00 AM - 8:00 PM', 'Sat: 10:00 AM - 6:00 PM', 'Sun: 11:00 AM - 5:00 PM']

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

export default function BeautySpa() {
  return (
    <>
      <PageHero title="Beauty" accent="Spa" subtitle="Indulge in luxury treatments that rejuvenate body and soul" image="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920" />
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div><img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800" alt="Beauty Spa" className="rounded-2xl shadow-xl w-full aspect-[4/3] object-cover" /></div>
            <div>
              <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Luxury Spa</span>
              <h2 className="font-serif text-3xl font-semibold text-ink mt-3 mb-6">Premium wellness in the heart of Abuja</h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">Our Beauty Spa offers a sanctuary of calm in Barumark Estate. From revitalizing facials to deeply relaxing massages, every treatment is designed to restore balance and radiance.</p>
              <Link to="/contact" className="inline-block bg-accent text-ink font-semibold px-8 py-3 rounded-lg hover:bg-accent/90">Book Appointment</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 px-6 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Our Offerings</span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-3">Our Treatments</h2>
          </motion.div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-12">
            {treatments.map((t, i) => (
              <motion.div key={t.title} variants={item} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? '' : ''}`}>
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}><img src={t.image} alt={t.title} className="rounded-2xl shadow-lg w-full aspect-[4/3] object-cover" /></div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}><span className="text-3xl block mb-4">{t.icon}</span><h3 className="font-serif text-2xl font-semibold text-ink mb-4">{t.title}</h3><p className="text-gray-500 text-lg leading-relaxed">{t.desc}</p></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_340px] gap-12">
            <div><h2 className="font-serif text-2xl font-semibold mb-4">First Visit?</h2><p className="text-gray-500 mb-6">Get 15% off your first treatment when you book online.</p><Link to="/contact" className="inline-block border-2 border-accent text-accent font-semibold px-8 py-3 rounded-lg hover:bg-accent hover:text-ink">Claim Offer</Link></div>
            <div className="bg-ink text-white rounded-2xl p-8"><h3 className="font-serif text-xl font-semibold mb-6">Opening Hours</h3>{hours.map((line, i) => <p key={i} className="text-gray-400 mb-3">{line}</p>)}</div>
          </div>
        </div>
      </section>
    </>
  )
}
