import { motion } from 'framer-motion'

export default function PageHero({ title, accent, subtitle, image, small }) {
  return (
    <section className={`relative flex items-center justify-center text-center text-white ${small ? 'h-[40vh] min-h-[280px]' : 'h-[50vh] min-h-[320px]'}`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.5) 100%), url(${image})`,
        }}
      />
      <div className="relative z-10 px-6 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-3"
        >
          {title} <span className="text-accent">{accent}</span>
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-white/90 text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
