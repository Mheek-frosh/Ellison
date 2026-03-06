import { motion } from 'framer-motion'

const values = [
  { title: 'Quality', desc: 'We never compromise on the quality of our services and products.' },
  { title: 'Community', desc: "We're committed to serving and strengthening our community." },
  { title: 'Innovation', desc: 'We continuously improve to bring you the best experience.' },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

export default function About() {
  return (
    <>
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center text-center text-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 100%), url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920')`,
          }}
        />
        <div className="relative z-10 px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-3xl md:text-4xl font-semibold"
          >
            About <span className="text-accent">Ellison</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-2 text-white/90">
            One place. Everything you need.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-2xl font-semibold mb-6"
          >
            Our Story
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 mb-4"
          >
            Ellison was founded with a simple vision: to bring the best of lifestyle under one roof. We believe you
            shouldn't have to travel across town for a spa treatment, groceries, a workout, or to find your dream home.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 mb-12"
          >
            From our Beauty Spa to our Mini Mart, Gym, and Real Estate division — we've created a destination where
            convenience meets quality. Whether you're here to relax, shop, train, or invest in property, Ellison is your
            lifestyle partner.
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-serif text-2xl font-semibold mb-8"
          >
            Our Values
          </motion.h2>
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid md:grid-cols-3 gap-6"
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={item}
                whileHover={{ y: -4 }}
                className="bg-white p-8 rounded-xl shadow-md"
              >
                <h3 className="font-serif text-lg font-semibold text-accent mb-3">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
