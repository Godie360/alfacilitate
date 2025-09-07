"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { FiArrowRight, FiDownload } from "react-icons/fi"
import dynamic from "next/dynamic"
import ErrorBoundary from "@/components/error-boundary"

// Dynamically import the ThreeScene component to avoid SSR issues
const ThreeScene = dynamic(
  () => import("@/components/three-scene").then(mod => mod.default),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 to-secondary-900/20 dark:from-primary-900/40 dark:to-secondary-900/40" />
  }
)

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  // State for typing animation
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Typing animation text
  const roles = ["Master of Ceremony", "Event Host", "Wedding MC", "Corporate Event Facilitator"]

  // Typing animation effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    const typingSpeed = 100 // milliseconds per character
    const deletingSpeed = 50 // milliseconds per character
    const delayBetweenRoles = 1000 // milliseconds to wait after typing before deleting

    let timeout: NodeJS.Timeout

    if (!isDeleting && currentText === currentRole) {
      // If we've finished typing the current role, wait before starting to delete
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, delayBetweenRoles)
    } else if (isDeleting && currentText === '') {
      // If we've finished deleting, move to the next role
      setIsDeleting(false)
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length)
    } else if (isDeleting) {
      // Delete one character
      timeout = setTimeout(() => {
        setCurrentText(currentText.slice(0, -1))
      }, deletingSpeed)
    } else {
      // Type one character
      timeout = setTimeout(() => {
        setCurrentText(currentRole.slice(0, currentText.length + 1))
      }, typingSpeed)
    }

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentRoleIndex, roles])

  return (
    <section 
      id="home" 
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16"
    >
      {/* Background Patterns */}
      <div className="absolute inset-0">
        {/* Geometric Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#9cca9c" strokeWidth="0.5"/>
              </pattern>
              <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="1" fill="#9cca9c" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        {/* Floating Geometric Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Large Circles */}
          <motion.div
            animate={{ 
              x: [0, 50, 0],
              y: [0, -30, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute -top-20 -right-20 h-40 w-40 rounded-full border-2 border-brand-green/20 dark:border-brand-green/30"
          />
          <motion.div
            animate={{ 
              x: [0, -40, 0],
              y: [0, 40, 0],
              rotate: [360, 180, 0]
            }}
            transition={{ 
              duration: 25, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute -bottom-20 -left-20 h-32 w-32 rounded-full border-2 border-primary-500/20 dark:border-primary-500/30"
          />

          {/* Medium Shapes */}
          <motion.div
            animate={{ 
              x: [0, 30, -20, 0],
              y: [0, -20, 30, 0],
              rotate: [0, 90, 180, 270, 360]
            }}
            transition={{ 
              duration: 15, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute top-1/4 right-1/4 h-20 w-20 rounded-lg border border-brand-green/15 dark:border-brand-green/25 bg-brand-green/5 dark:bg-brand-green/10"
          />
          <motion.div
            animate={{ 
              x: [0, -25, 20, 0],
              y: [0, 25, -15, 0],
              rotate: [360, 270, 180, 90, 0]
            }}
            transition={{ 
              duration: 18, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute bottom-1/3 left-1/3 h-16 w-16 rounded-full border border-primary-500/15 dark:border-primary-500/25 bg-primary-500/5 dark:bg-primary-500/10"
          />

          {/* Small Decorative Elements */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute top-20 left-20 h-8 w-8 rounded-full bg-brand-green/20 dark:bg-brand-green/30"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-32 right-32 h-6 w-6 rounded-full bg-primary-500/20 dark:bg-primary-500/30"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.4, 0.7, 0.4]
            }}
            transition={{ 
              duration: 2.5, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute top-1/2 left-10 h-4 w-4 rounded-full bg-brand-green/25 dark:bg-brand-green/35"
          />
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green/5 via-transparent to-primary-500/5 dark:from-brand-green/10 dark:via-transparent dark:to-primary-500/10" />
        <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/30 to-transparent dark:from-transparent dark:via-dark-900/30 dark:to-transparent" />
      </div>

      {/* 3D Background */}
      {typeof window !== 'undefined' && (
        <ErrorBoundary>
          <ThreeScene />
        </ErrorBoundary>
      )}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-white/60 dark:bg-dark-900/60" />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-32 md:px-6">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-2 text-xl font-medium text-brand-green dark:text-brand-green">
                Hello, I'm
              </h2>
              <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white md:text-5xl lg:text-6xl">
                AL-Facilitate
              </h1>

              <div className="mb-6 h-12">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-xl font-medium text-brand-green dark:text-brand-green md:text-2xl"
                >
                  I'm a{" "}
                  <span className="inline-block">
                    {currentText}
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ 
                        duration: 0.8, 
                        repeat: Infinity,
                        repeatType: "loop",
                      }}
                      className="inline-block ml-1 w-0.5 h-5 bg-brand-green dark:bg-brand-green"
                      style={{ verticalAlign: 'middle' }}
                    />
                  </span>
                </motion.div>
              </div>

              <motion.p 
                className="mb-8 max-w-lg text-gray-600 dark:text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                Professional Master of Ceremony specializing in weddings, corporate events, and special occasions. 
                Creating memorable experiences with charisma, professionalism, and seamless event coordination.
              </motion.p>

              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <Link 
                  href="#events"
                  className="flex items-center rounded-full bg-brand-green px-6 py-3 font-medium text-white transition-colors hover:bg-primary-700 dark:bg-brand-green dark:hover:bg-primary-600"
                >
                  View Events
                  <FiArrowRight className="ml-2" />
                </Link>
                <Link 
                  href="#contact"
                  className="flex items-center rounded-full border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-200 dark:hover:bg-dark-700"
                >
                  Book Now
                  <FiDownload className="ml-2" />
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex justify-center"
          >
            <div className="relative h-80 w-80 md:h-96 md:w-96">
              {/* Profile Image */}
              <Image
                src="/images/DSC04910.png"
                alt="al facilitate profile"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 320px, 384px"
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 transform"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center"
          >
            <span className="mb-2 text-sm text-gray-500 dark:text-gray-400">Scroll Down</span>
            <div className="h-6 w-6 rounded-full border-2 border-gray-400 dark:border-gray-600">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="mx-auto mt-1 h-2 w-2 rounded-full bg-gray-400 dark:bg-gray-600"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
