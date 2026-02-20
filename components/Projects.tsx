'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Speaker Verification & Identification System',
    description:
      'Built a voice-based authentication system using Node.js and Express integrated with a Python-powered recognition engine.',
    technologies: ['Node.js', 'Express.js', 'Python', 'MongoDB', 'REST APIs'],
    image: '/projects/Speaker Verification and identification system.png',
  },
  {
    title: 'Amazon Alexa + Chatbot Integration',
    description:
      'Developed an interactive voice experience by integrating Alexa skills with a backend chatbot.',
    technologies: ['Node.js', 'AWS Lambda', 'Alexa Skills Kit', 'REST APIs'],
    image: '/projects/Amazon alexa.png',
  },
{
    title: 'E-commerce Business Intelligence Dashboard',
    description:
      'Built KPI-driven analytics dashboards using Power BI and Python to track revenue trends, customer behavior, and sales performance, delivering actionable business insights.',
    technologies: ['Power BI', 'Python', 'Pandas', 'NumPy', 'Excel'],
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&auto=format&fit=crop&q=80',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Real-Time Chat with Sentiment Analysis',
    description:
      'Developed a real-time chat application with live messaging and integrated sentiment analysis to detect user emotions and enhance response quality.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Python'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    color: 'from-pink-500 to-rose-500',
  },
  {
    title: 'Purchase Order & RFQ Management System',
    description:
      'Contributed to backend architecture for RFQ lifecycle management, product catalog, order processing, and purchase order systems. Designed MongoDB schemas and optimized backend workflows.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'MERN Stack'],
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&auto=format&fit=crop&q=80',
    color: 'from-blue-600 to-purple-600',
  },
]

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="projects" className="relative py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of projects I've worked on. Each project represents a unique challenge and learning experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl overflow-hidden group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-80 transition-opacity duration-300`}
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
