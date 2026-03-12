'use client'

import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Download, Mail, Briefcase } from 'lucide-react'

export default function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative px-4">
      <div className="max-w-5xl mx-auto text-center z-10">
        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-display font-bold gradient-text mb-6">
            Nguyen Van Hieu
          </h1>
        </motion.div>

        {/* Animated subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-2xl md:text-3xl text-cosmic-cyan text-glow-cyan mb-8 h-12"
        >
          <TypeAnimation
            sequence={[
              'Technology Explorer',
              2000,
              'Information Technology Student',
              2000,
              'Future Digital Engineer',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto"
        >
          Exploring the intersection of technology, engineering, and digital systems. 
          Passionate about AutoCAD, AI tools, and modern software development.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-cosmic-purple to-cosmic-blue rounded-lg font-semibold text-white glow-purple hover:scale-105 transition-transform cursor-hover inline-flex items-center gap-2"
          >
            <Briefcase size={20} />
            View Portfolio
          </a>

          <a
            href="https://drive.google.com/file/d/1KxgaeL4H-rMkEzq2Nq9VojcEj0U906an/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 glass rounded-lg font-semibold text-cosmic-cyan hover:scale-105 transition-transform cursor-hover inline-flex items-center gap-2"
          >
            <Download size={20} />
            Download CV
          </a>

          <a
            href="#contact"
            className="px-8 py-4 glass rounded-lg font-semibold text-white hover:scale-105 transition-transform cursor-hover inline-flex items-center gap-2"
          >
            <Mail size={20} />
            Contact Me
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-cosmic-cyan rounded-full mx-auto flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-cosmic-cyan rounded-full"
            />
          </motion.div>
          <p className="text-cosmic-cyan text-sm mt-2">Scroll to explore</p>
        </motion.div>
      </div>
    </section>
  )
}
