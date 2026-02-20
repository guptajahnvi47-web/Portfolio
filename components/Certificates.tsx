'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const certificates = [
  {
    title: 'Complete Web & Mobile Designer: UI/UX, Figma, +more',
    provider: 'Udemy',
    date: 'Dec 8, 2025',
    image: '/certificates/UI-UX Certificate - Udemy.png',
  },
  {
    title: 'Python Programming – Foundation Course for Data Engineers',
    provider: 'Udemy',
    date: 'Jan 17, 2026',
    image: '/certificates/Python Certificate - Udemy.png',
  },
  {
    title: 'Introduction to SQL',
    provider: 'Simplilearn SkillUp',
    date: 'Jan 29, 2026',
    image: '/certificates/sql-intro.png',
  },
]

export default function Certificates() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="certificates" className="relative py-20">
      <div className="container mx-auto px-4">

        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Certificates</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A snapshot of courses and programs I have completed to strengthen my technical skills.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-2xl overflow-hidden shadow-xl"
            >
              {/* Image Section */}
              <div className="relative h-48 md:h-56 overflow-hidden bg-black">
                <motion.img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain bg-black"
                  initial={{ scale: 1.02 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              </div>

              {/* Content Section */}
              <div className="p-5">
                <p className="text-sm text-primary font-semibold mb-1">
                  {cert.provider}
                </p>
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-400">
                  Completed on {cert.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
