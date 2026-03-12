'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skillCategories = [
  {
    title: 'Technology Tools',
    skills: [
      { name: 'Web Technologies', level: 'Intermediate' },
      { name: 'HTML/CSS', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Beginner' },
    ],
    color: 'purple',
  },
  {
    title: 'Engineering Tools',
    skills: [
      { name: 'AutoCAD', level: 'Intermediate' },
      { name: 'Technical Drawing', level: 'Intermediate' },
      { name: 'BIM Concepts', level: 'Beginner' },
    ],
    color: 'blue',
  },
  {
    title: 'AI & Modern Tools',
    skills: [
      { name: 'Gemini AI', level: 'Intermediate' },
      { name: 'AI Tool Usage', level: 'Intermediate' },
      { name: 'Prompt Engineering', level: 'Beginner' },
    ],
    color: 'cyan',
  },
  {
    title: 'Other Skills',
    skills: [
      { name: 'Computer Hardware', level: 'Intermediate' },
      { name: 'System Optimization', level: 'Intermediate' },
      { name: 'Problem Solving', level: 'Intermediate' },
    ],
    color: 'purple',
  },
]

export default function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="skills" className="min-h-screen py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold gradient-text mb-4">Skills & Expertise</h2>
          <p className="text-cosmic-cyan text-xl">Technologies and Tools I Work With</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: categoryIdx * 0.1, duration: 0.6 }}
              className="glass rounded-xl p-6 hover:scale-[1.02] transition-transform"
            >
              <h3 className={`text-2xl font-display font-semibold text-cosmic-${category.color} mb-6`}>
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: categoryIdx * 0.1 + skillIdx * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-sm text-cosmic-cyan">{skill.level}</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r from-cosmic-${category.color} to-cosmic-blue`}
                        initial={{ width: 0 }}
                        animate={isInView ? { 
                          width: skill.level === 'Beginner' ? '40%' : 
                                 skill.level === 'Intermediate' ? '70%' : '90%' 
                        } : {}}
                        transition={{ delay: categoryIdx * 0.1 + skillIdx * 0.1 + 0.3, duration: 1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
