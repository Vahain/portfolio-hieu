'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Terminal } from 'lucide-react'

const commands: { [key: string]: string } = {
  help: `Available commands:
  - help: Show this help message
  - about: Learn about Hieu
  - skills: View technical skills
  - projects: List projects
  - contact: Get contact information
  - clear: Clear terminal`,
  about: `Nguyen Van Hieu
  ├── Role: IT Student
  ├── Location: Vietnam
  ├── Interests: Technology, Engineering, AutoCAD
  └── Status: Learning and exploring`,
  skills: `Technical Skills:
  ├── Web Technologies (Intermediate)
  ├── AutoCAD (Intermediate)
  ├── Gemini AI (Intermediate)
  ├── Hardware Optimization (Intermediate)
  └── Problem Solving (Intermediate)`,
  projects: `Projects:
  1. AutoCAD Technical Drawings
  2. Web Technology Experiments
  3. Computer Hardware Optimization
  4. AI Tool Exploration`,
  contact: `Contact Information:
  📧 Available through contact form below
  🔗 LinkedIn: [See contact section]
  💼 GitHub: [See contact section]`,
}

export default function TerminalSection() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<{ command: string; output: string }[]>([
    { command: '', output: 'Welcome to Hieu\'s Interactive Terminal! Type "help" for available commands.' },
  ])

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault()
    const cmd = input.trim().toLowerCase()
    
    if (cmd === 'clear') {
      setHistory([])
      setInput('')
      return
    }

    const output = commands[cmd] || `Command not found: ${cmd}. Type "help" for available commands.`
    setHistory([...history, { command: cmd, output }])
    setInput('')
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass rounded-xl overflow-hidden">
          {/* Terminal Header */}
          <div className="bg-gradient-to-r from-cosmic-purple to-cosmic-blue p-4 flex items-center gap-3">
            <Terminal className="text-white" size={20} />
            <span className="text-white font-mono font-semibold">hieu@portfolio:~$</span>
            <div className="ml-auto flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
          </div>

          {/* Terminal Body */}
          <div className="bg-black bg-opacity-80 p-6 font-mono text-sm">
            <div className="space-y-4 max-h-96 overflow-y-auto mb-4">
              {history.map((item, idx) => (
                <div key={idx}>
                  {item.command && (
                    <div className="text-cosmic-cyan">
                      <span className="text-green-400">$</span> {item.command}
                    </div>
                  )}
                  <div className="text-gray-300 whitespace-pre-line mt-1">{item.output}</div>
                </div>
              ))}
            </div>

            <form onSubmit={handleCommand} className="flex items-center gap-2">
              <span className="text-green-400">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent text-cosmic-cyan outline-none"
                placeholder="Type a command..."
                autoFocus
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
