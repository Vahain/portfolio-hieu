'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Github, Linkedin, Send, MapPin } from 'lucide-react'

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  return (
    <section id="contact" className="min-h-screen py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold gradient-text mb-4">Get In Touch</h2>
          <p className="text-cosmic-cyan text-xl">Let's Connect and Collaborate</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-display font-semibold gradient-text mb-6">
                Let's Work Together
              </h3>
              <p className="text-gray-300 leading-relaxed mb-8">
                I'm always interested in hearing about new opportunities, collaborations, or just 
                connecting with fellow technology enthusiasts. Feel free to reach out!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cosmic-purple to-cosmic-blue flex items-center justify-center glow-purple">
                  <MapPin className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-cosmic-cyan font-semibold">Location</p>
                  <p className="text-gray-300">Ha Noi City, Vietnam</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cosmic-blue to-cosmic-cyan flex items-center justify-center glow-blue">
                  <Mail className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-cosmic-cyan font-semibold">Email</p>
                  <p className="text-gray-300">ngvalhieu@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-8">
               <a
                  href="https://github.com/Vahain"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-gray-800 hover:bg-gradient-to-r hover:from-cosmic-purple hover:to-cosmic-blue flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-hover"
                  aria-label="GitHub Profile"
                >
                  <Github className="text-white" size={20} />
                </a>

               {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/nguyễn-hiếu-456ab3263"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-gray-800 hover:bg-gradient-to-r hover:from-cosmic-blue hover:to-cosmic-cyan flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-hover"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="text-white" size={20} />
                </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass rounded-xl p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-cosmic-cyan mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cosmic-cyan focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-cosmic-cyan mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cosmic-cyan focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-cosmic-cyan mb-2">Message</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-cosmic-cyan focus:outline-none transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full bg-gradient-to-r from-cosmic-purple to-cosmic-blue rounded-lg px-8 py-4 text-white font-semibold glow-purple hover:scale-[1.02] transition-transform cursor-hover inline-flex items-center justify-center gap-2"
              >
                {submitted ? (
                  <>✓ Message Sent!</>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 text-center text-gray-400"
        >
          <p>&copy; {new Date().getFullYear()} Nguyen Van Hieu. </p>
        </motion.div>
      </div>
    </section>
  )
}
