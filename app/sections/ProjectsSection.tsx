'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, Cpu, Ruler, Sparkles } from 'lucide-react'

const projects = [
  {
    title: 'AutoCAD Technical Drawings',
    description: 'Created detailed technical drawings and blueprints using AutoCAD, focusing on precision and professional standards.',
    tools: ['AutoCAD', 'Technical Drawing', '2D Design'],
    icon: Ruler,
    color: 'purple',
  },
  {
    title: 'Web Technology Experiments',
    description: 'Exploring modern web technologies through hands-on projects, learning HTML, CSS, and JavaScript fundamentals.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    icon: Code,
    color: 'blue',
  },
  {
    title: 'Computer Hardware Optimization',
    description: 'Optimizing computer systems for better performance, understanding hardware components and system configuration.',
    tools: ['Hardware', 'System Optimization', 'Troubleshooting'],
    icon: Cpu,
    color: 'cyan',
  },
  {
    title: 'AI Tool Exploration',
    description: 'Learning to use AI tools like Gemini for various tasks, understanding prompt engineering and AI capabilities.',
    tools: ['Gemini AI', 'Prompt Engineering', 'AI Tools'],
    icon: Sparkles,
    color: 'purple',
  },
]

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="projects" className="min-h-screen py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold gradient-text mb-4">Projects & Experiments</h2>
          <p className="text-cosmic-cyan text-xl">My Learning Journey Through Projects</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="glass rounded-xl p-6 hover:scale-[1.02] transition-all duration-300 group cursor-hover"
            >
              <div className={`w-16 h-16 rounded-lg bg-gradient-to-r from-cosmic-${project.color} to-cosmic-blue flex items-center justify-center mb-6 glow-${project.color} group-hover:scale-110 transition-transform`}>
                <project.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-display font-semibold text-white mb-3">
                {project.title}
              </h3>
              
              <p className="text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 bg-gray-800 rounded-full text-sm text-cosmic-cyan"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
