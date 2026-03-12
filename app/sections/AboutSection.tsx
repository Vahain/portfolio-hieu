'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, Award, BookOpen, Cpu } from 'lucide-react'

const stats = [
  { icon: BookOpen, label: 'Learning Hours', value: '500+', color: 'purple' },
  { icon: Code, label: 'Technologies Explored', value: '15+', color: 'blue' },
  { icon: Award, label: 'Certificates', value: '2', color: 'cyan' },
  { icon: Cpu, label: 'Projects Completed', value: '10+', color: 'purple' },
]

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="about" className="min-h-screen py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold gradient-text mb-4">About Me</h2>
          <p className="text-cosmic-cyan text-xl">My Journey in Technology</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-display font-semibold text-cosmic-cyan">
              Technology Explorer & Student
            </h3>
            <p className="text-gray-300 leading-relaxed">
              I'm Nguyen Van Hieu, an Information Technology student from Vietnam with a passion for 
              exploring the intersection of technology and engineering. My journey involves learning 
              modern software technologies while developing skills in technical drawing tools like AutoCAD.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I believe in a growth mindset and continuous learning. My interests span from web technologies 
              and AI tools to digital engineering workflows and BIM-related systems. I approach each new 
              technology with curiosity and patience, always eager to understand how things work.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Beyond academics, I enjoy optimizing computer hardware, experimenting with AI tools like Gemini, 
              and exploring how digital systems can improve engineering workflows.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-2xl p-8 glow-blue"
          >
            <h4 className="text-2xl font-display font-semibold text-cosmic-cyan mb-6">
              Key Characteristics
            </h4>
            <ul className="space-y-4">
              {['Curious Explorer', 'Patient Learner', 'Technology Enthusiast', 'Self-Motivated', 'Practical Mindset'].map((trait, idx) => (
                <motion.li
                  key={trait}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <div className="w-2 h-2 bg-cosmic-cyan rounded-full glow-cyan" />
                  {trait}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8 + idx * 0.1 }}
              className="glass rounded-xl p-6 text-center hover:scale-105 transition-transform cursor-hover"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-3 text-cosmic-${stat.color}`} />
              <h4 className="text-3xl font-bold gradient-text mb-2">{stat.value}</h4>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
