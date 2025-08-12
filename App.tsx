"use client"

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import PricingSection from './components/PricingSection'
import MaterialsSection from './components/MaterialsSection'
import CourseSection from './components/CourseSection'
import ReviewsSection from './components/ReviewsSection'
import CollaborationSection from './components/CollaborationSection'
import ParticlesBackground from './components/ParticlesBackground'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const toggleTheme = () => setIsDarkMode(!isDarkMode)

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <ParticlesBackground />
      
      <Navigation isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main>
        <HeroSection />
        <AboutSection />
        <PricingSection />
        <MaterialsSection />
        <CourseSection />
        <ReviewsSection />
        <CollaborationSection />
      </main>
      
      <ScrollToTop />
    </div>
  )
}