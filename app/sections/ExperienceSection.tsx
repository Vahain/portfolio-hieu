'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Users, MessageSquare } from 'lucide-react'

const experiences = [
  {
    title: 'Customer Service Experience',
    organization: 'Retail Environment',
    period: '2022 - Present',
    description: 'Developed strong communication and teamwork skills through customer interaction and problem-solving in a fast-paced environment.',
    icon: MessageSquare,
    skills: ['Communication', 'Problem Solving', 'Customer Relations'],
  },
  {
    title: 'Team Collaboration',
    organization: 'Group Projects',
    period: '2021 - Present',
    description: 'Worked collaboratively on various academic and technical projects, learning the importance of teamwork and coordination.',
    icon: Users,
    skills: ['Teamwork', 'Coordination', 'Collaboration'],
  },
  {
    title: 'Technical Learning',
    organization: 'Self-Directed Study',
    period: '2020 - Present',
    description: 'Continuously learning new technologies, tools, and engineering software through online courses and practical application.',
    icon: Briefcase,
    skills: ['Self-Learning', 'Technical Skills', 'Adaptability'],
  },
]

export default function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="experience" className="min-h-screen py-20 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold gradient-text mb-4">Experience</h2>
          <p className="text-cosmic-cyan text-xl">My Professional and Learning Journey</p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cosmic-purple via-cosmic-blue to-cosmic-cyan" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-6 w-4 h-4 rounded-full bg-cosmic-cyan glow-cyan" />
                
                {/* Icon */}
                <div className="absolute left-0 top-0 w-16 h-16 rounded-full bg-gradient-to-r from-cosmic-purple to-cosmic-blue flex items-center justify-center glow-purple">
                  <exp.icon className="w-8 h-8 text-white" />
                </div>

                <div className="glass rounded-xl p-6 ml-4">
                  <h3 className="text-2xl font-display font-semibold text-white mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-cosmic-cyan mb-1">{exp.organization}</p>
                  <p className="text-sm text-gray-400 mb-4">{exp.period}</p>
                  <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-gray-800 rounded-full text-sm text-cosmic-cyan"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
