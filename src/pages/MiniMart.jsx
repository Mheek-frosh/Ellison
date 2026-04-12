import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'

// Array containing the various item sub-categories offered at the Mini Mart
const categories = [
  { title: 'Fresh Produce', desc: 'Daily delivery of fresh fruits, vegetables and salad greens.', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600', icon: '🥬' },
  { title: 'Dairy & Beverages', desc: 'Milk, yogurt, juices, soft drinks and energy drinks.', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600', icon: '🥛' },
  { title: 'Groceries & Pantry', desc: 'Snacks, canned goods, pasta, rice and household staples.', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600', icon: '🛒' },
  { title: 'Convenience Items', desc: 'Toiletries, basic pharmacy, magazines and more.', image: 'https://images.unsplash.com/photo-1555529906-3b8131fcf438?w=600', icon: '🧴' },
]

// Array defining the key features of the Mini Mart
const features = [
  { icon: '⏰', title: 'Extended Hours', desc: '7 AM - 10 PM daily' },
  { icon: '💰', title: 'Member Discounts', desc: '5% off for members' },
  { icon: '📍', title: 'Prime Location', desc: 'Barumark Estate, Wuye' },
]

// Constant defining the operational hours of the Mini Mart
const hours = ['Mon - Sun: 7:00 AM - 10:00 PM']

// Framer motion variants for staggering child elements sequentially
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }

// Framer motion variants for individual visual element sliding animation
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

/**
 * MiniMart Page Component
 * Renders the Mini Mart sub-page, showcasing its products, features, categories, and opening hours.
 */
export default function MiniMart() {
  return (
    <>
      <PageHero title="Mini" accent="Mart" subtitle="Fresh produce, daily essentials & everything you need" image="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1920" />
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-cream rounded-3xl overflow-hidden grid lg:grid-cols-2">
            <div><img src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800" alt="Mini Mart" className="w-full aspect-[4/3] object-cover" /></div>
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Your Neighborhood Store</span>
              <h2 className="font-serif text-3xl font-semibold text-ink mt-3 mb-6">Convenience at your doorstep</h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">Ellison Mini Mart brings fresh produce, daily essentials, and household goods right to Barumark Estate. Stop by for groceries or quick pick-ups.</p>
              <Link to="/contact" className="inline-block bg-accent text-ink font-semibold px-8 py-3 rounded-lg hover:bg-accent/90">Enquire</Link>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">What We Offer</span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-3">Categories</h2>
          </motion.div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((c) => (
              <motion.div key={c.title} variants={item} whileHover={{ y: -6 }} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group">
                <div className="aspect-[4/3] overflow-hidden relative"><img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /><span className="absolute top-4 left-4 text-3xl bg-white/90 rounded-lg p-2">{c.icon}</span></div>
                <div className="p-6"><h3 className="font-serif text-xl font-semibold text-ink mb-2">{c.title}</h3><p className="text-gray-500 text-sm">{c.desc}</p></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      <section className="py-20 px-6 bg-ink text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <span className="text-4xl block mb-4">{f.icon}</span><h3 className="font-serif text-xl font-semibold mb-2">{f.title}</h3><p className="text-gray-400">{f.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white/5 rounded-2xl p-8 md:p-12">
            <div><h3 className="font-serif text-2xl font-semibold mb-2">Store Hours</h3>{hours.map((line, i) => <p key={i} className="text-gray-400 text-lg">{line}</p>)}</div>
            <p className="text-gray-400 text-center md:text-right">Members get 5% off every purchase. Ask in-store for details.</p>
            <Link to="/contact" className="inline-block bg-accent text-ink font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-ink">Get Info</Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
