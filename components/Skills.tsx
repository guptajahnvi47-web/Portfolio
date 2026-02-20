'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const skills = [
  { name: 'Node.js', level: 90, color: 'from-green-400 to-green-600' },
  { name: 'Express.js', level: 88, color: 'from-emerald-400 to-emerald-600' },
  { name: 'MongoDB', level: 85, color: 'from-amber-500 to-amber-600' },
  { name: 'React.js', level: 80, color: 'from-sky-400 to-sky-600' },
  { name: 'JavaScript', level: 88, color: 'from-yellow-400 to-yellow-600' },
  { name: 'Python', level: 75, color: 'from-blue-500 to-blue-700' },
  { name: 'SQL', level: 80, color: 'from-indigo-400 to-indigo-600' },
  { name: 'AWS', level: 70, color: 'from-purple-500 to-purple-700' },
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="relative py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="glass rounded-xl p-6"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold">{skill.name}</span>
                <span className="text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : {}}
                  transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8 gradient-text">
            Other Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Git',
              'Postman',
              'MongoDB Compass',
              'VS Code',
              'MySQL',
              'Power BI',
              'Excel',
              'Pandas',
              'NumPy',
              'Matplotlib',
              'Amazon Developer Console',
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.05, type: 'spring' }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="glass px-6 py-3 rounded-full text-sm font-medium hover:bg-white hover:bg-opacity-10 transition-all cursor-default"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
