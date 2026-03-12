'use client'

import { useEffect, useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import GalaxyBackground from './components/GalaxyBackground'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import CertificatesSection from './sections/CertificatesSection'
import ExperienceSection from './sections/ExperienceSection'
import ContactSection from './sections/ContactSection'
import TerminalSection from './sections/TerminalSection'
import AIAssistant from './components/AIAssistant'
import ScrollProgress from './components/ScrollProgress'

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3000)
    
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <GalaxyBackground />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <TerminalSection />
        <ExperienceSection />
        <ContactSection />
      </div>

      <AIAssistant />
    </main>
  )
}
