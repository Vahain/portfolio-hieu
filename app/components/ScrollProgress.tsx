'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cosmic-purple via-cosmic-blue to-cosmic-cyan z-50 origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
