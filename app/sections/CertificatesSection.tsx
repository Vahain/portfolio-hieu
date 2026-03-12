'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Download, ExternalLink } from 'lucide-react'

const certificates = [
  {
    title: 'AutoCAD Certificate',
    issuer: 'Technical Training Institute',
    description: 'Completed comprehensive AutoCAD training covering 2D technical drawing and design principles.',
    link: 'https://drive.google.com/file/d/1zUxcJPhy8fa-Qc9_0bgKa6Kd4xtNII38/view?usp=sharing',
    color: 'purple',
  },
  {
    title: 'Gemini AI Certificate',
    issuer: 'Google AI',
    description: 'Certified in using Gemini AI for various tasks including prompt engineering and AI-assisted workflows.',
    link: 'https://drive.google.com/file/d/1zaEQXpDEuErF1_fQMUoZ432Ebv51gRdR/view?usp=sharing',
    color: 'cyan',
  },
]

export default function CertificatesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="certificates" className="min-h-screen py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold gradient-text mb-4">Certificates</h2>
          <p className="text-cosmic-cyan text-xl">Professional Training and Certifications</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="glass rounded-xl p-8 hover:scale-[1.02] transition-all duration-300 group"
            >
              <div className={`w-20 h-20 rounded-full bg-gradient-to-r from-cosmic-${cert.color} to-cosmic-blue flex items-center justify-center mb-6 glow-${cert.color} mx-auto group-hover:scale-110 transition-transform`}>
                <Award className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-display font-semibold text-white text-center mb-2">
                {cert.title}
              </h3>
              
              <p className="text-cosmic-cyan text-center mb-4">
                {cert.issuer}
              </p>
              
              <p className="text-gray-300 text-center mb-6 leading-relaxed">
                {cert.description}
              </p>
              
              <div className="flex gap-3 justify-center">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-gradient-to-r from-cosmic-purple to-cosmic-blue rounded-lg text-white font-semibold hover:scale-105 transition-transform cursor-hover inline-flex items-center gap-2"
                >
                  <ExternalLink size={18} />
                  View
                </a>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 glass rounded-lg text-cosmic-cyan font-semibold hover:scale-105 transition-transform cursor-hover inline-flex items-center gap-2"
                >
                  <Download size={18} />
                  Download
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
