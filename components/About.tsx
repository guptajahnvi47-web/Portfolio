'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FaServer, FaDatabase, FaRobot } from 'react-icons/fa'

const aboutCards = [
  {
    icon: FaServer,
    title: 'Backend Engineering',
    description:
      'I design and build scalable RESTful APIs, core business workflows, and reliable backend systems in the MERN stack.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: FaDatabase,
    title: 'Data & Architecture',
    description:
      'I structure MongoDB schemas, optimize queries, and architect data flows that keep applications fast and maintainable.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: FaRobot,
    title: 'Intelligent Systems',
    description:
      'I integrate Python-driven analytics, chatbots, and voice-based systems to solve real-world business problems.',
    color: 'from-orange-500 to-red-500',
  },
]

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="relative py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            I am a Full Stack Developer with a strong backend focus, currently working as a Graduate Engineer Trainee at
            Way2Reach. I specialize in building scalable RESTful APIs using Node.js and Express within the MERN stack
            ecosystem.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {aboutCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass rounded-2xl p-8 hover:bg-white hover:bg-opacity-10 transition-all"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${card.color} flex items-center justify-center mb-6 mx-auto`}>
                <card.icon className="text-2xl text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center">{card.title}</h3>
              <p className="text-gray-400 text-center">{card.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Additional About Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 glass rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 gradient-text">My Journey</h3>
              <p className="text-gray-300 mb-4">
                I have hands-on experience designing MongoDB schemas, optimizing query performance, and developing core
                business workflows including RFQ lifecycle management, order processing, and purchase order systems.
                I also leverage Python for scripting, analytics, and intelligent systems.
              </p>
              <p className="text-gray-300">
                My experience spans backend engineering, chatbot integrations, voice-based systems, analytics
                dashboards, and real-time applications. I enjoy building reliable systems that are scalable,
                maintainable, and production-ready.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center font-bold">
                  1+
                </div>
                <div>
                  <h4 className="font-semibold">Years Experience</h4>
                  <p className="text-gray-400 text-sm">Including internships and full-time roles</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center font-bold">
                  6+
                </div>
                <div>
                  <h4 className="font-semibold">Major Projects</h4>
                  <p className="text-gray-400 text-sm">Backend, analytics & intelligent systems</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-red-600 flex items-center justify-center font-bold">
                  4+
                </div>
                <div>
                  <h4 className="font-semibold">Core Domains</h4>
                  <p className="text-gray-400 text-sm">Backend, voice, chatbots & analytics</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
