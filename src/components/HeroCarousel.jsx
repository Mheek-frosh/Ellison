import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920',
    title: 'Beauty &',
    accent: 'Wellness',
    desc: 'Indulge in premium spa treatments and revitalize your senses',
    link: '/beauty-spa',
    label: 'Explore Spa',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1920',
    title: 'Fresh',
    accent: 'Daily',
    desc: 'Your neighborhood Mini Mart for groceries and convenience',
    link: '/mini-mart',
    label: 'Shop Now',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920',
    title: 'Train',
    accent: 'Stronger',
    desc: 'State-of-the-art gym facilities for your fitness journey',
    link: '/gym',
    label: 'Join Gym',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920',
    title: 'Find Your',
    accent: 'Dream',
    desc: 'Premium real estate solutions for buyers and sellers',
    link: '/real-estate',
    label: 'View Listings',
  },
]

export default function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const current = slides[index]

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative h-[85vh] min-h-[500px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0.35) 100%), url(${current.image})`,
          }}
        >
          <div className="absolute bottom-0 left-0 right-0 pt-32 pb-24 px-6 bg-gradient-to-t from-ink/95 via-ink/50 to-transparent">
            <div className="max-w-6xl mx-auto">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-white font-serif text-4xl md:text-5xl lg:text-6xl font-semibold mb-4 tracking-tight"
              >
                {current.title} <span className="text-accent">{current.accent}</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="text-white/90 text-lg max-w-lg mb-6"
              >
                {current.desc}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <Link
                  to={current.link}
                  className="inline-block bg-accent text-ink font-semibold px-8 py-4 rounded hover:bg-accent/90 transition-colors"
                >
                  {current.label}
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav buttons */}
      <button
        onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/30 text-white flex items-center justify-center text-2xl hover:bg-accent hover:border-accent hover:text-ink transition-all z-10"
        aria-label="Previous"
      >
        ‹
      </button>
      <button
        onClick={() => setIndex((i) => (i + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/30 text-white flex items-center justify-center text-2xl hover:bg-accent hover:border-accent hover:text-ink transition-all z-10"
        aria-label="Next"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${i === index ? 'bg-accent' : 'bg-white/40 hover:bg-white/60'}`}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </section>
  )
}
