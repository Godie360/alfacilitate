"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { FiUser, FiMic, FiTarget, FiCalendar } from "react-icons/fi"

// Timeline item component
const TimelineItem = ({ 
  year, 
  title, 
  description, 
  icon, 
  index 
}: { 
  year: string
  title: string
  description: string
  icon: React.ReactNode
  index: number
}) => {
  const itemRef = useRef(null)
  const isInView = useInView(itemRef, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className="flex gap-4"
    >
      {/* Timeline line and dot */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green/20 text-brand-green dark:bg-brand-green/30 dark:text-brand-green">
          {icon}
        </div>
        {index < 3 && <div className="h-full w-0.5 bg-gray-200 dark:bg-gray-700" />}
      </div>

      {/* Content */}
      <div className="pb-10">
        <span className="mb-1 block text-sm font-medium text-brand-green dark:text-brand-green">
          {year}
        </span>
        <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

export default function AboutSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const timelineItems = [
    {
      year: "2018",
      title: "The Beginning",
      description: "AL - Facilitate started as a passion project, hosting small community events and discovering the joy of bringing people together through ceremony and celebration.",
      icon: <FiMic className="h-5 w-5" />
    },
    {
      year: "2020",
      title: "Professional Services",
      description: "Expanded to offer professional master of ceremony services, specializing in weddings, corporate events, and special occasions across Tanzania.",
      icon: <FiUser className="h-5 w-5" />
    },
    {
      year: "2022",
      title: "Full Event Coordination",
      description: "Developed comprehensive event coordination expertise, ensuring seamless experiences from initial planning to flawless execution.",
      icon: <FiCalendar className="h-5 w-5" />
    },
    {
      year: "Present",
      title: "Premier MC Brand",
      description: "Established AL - Facilitate as Tanzania's premier MC and event facilitation brand, creating memorable experiences for clients nationwide.",
      icon: <FiTarget className="h-5 w-5" />
    }
  ]

  return (
    <section id="about" className="relative bg-gray-50 py-20 dark:bg-dark-800 md:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="about-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#9cca9c" strokeWidth="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#about-grid)" />
        </svg>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-20 right-20 h-16 w-16 rounded-full border border-brand-green/10 dark:border-brand-green/20 bg-brand-green/5 dark:bg-brand-green/10"
        />
        <motion.div
          animate={{ 
            y: [0, 15, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-20 left-20 h-12 w-12 rounded-lg border border-primary-500/10 dark:border-primary-500/20 bg-primary-500/5 dark:bg-primary-500/10"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            About AL - Facilitate
          </h2>
          <div className="mx-auto h-1 w-20 bg-brand-green dark:bg-brand-green"></div>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Image and intro */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="relative mb-6 h-80 overflow-hidden rounded-lg shadow-xl md:h-96">
              {/* About Image */}
              <Image
                src="/images/IMG_1157.jpg "
                alt="al facilitate about"
                fill
                className="object-cover"
                priority
              />
            </div>

            <h3 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">
              Who is AL - Facilitate?
            </h3>
            <p className="mb-4 text-gray-600 dark:text-gray-300">
              AL - Facilitate is a professional Master of Ceremony and event coordination specialist based in Tanzania. 
              With a passion for bringing people together through meaningful ceremonies and celebrations, we create 
              unforgettable experiences that leave lasting memories.
            </p>
            <p className="mb-4 text-gray-600 dark:text-gray-300">
              The mission is to transform ordinary events into extraordinary experiences. Whether it's a wedding, 
              corporate gathering, or special celebration, we bring charisma, professionalism, and seamless coordination 
              to every occasion.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              We understand that every event tells a story, and we're here to help you tell yours perfectly. 
              From intimate gatherings to grand celebrations, AL - Facilitate ensures every moment is beautifully 
              orchestrated and memorable.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="flex flex-col justify-center">
            <motion.h3
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-6 text-2xl font-bold text-gray-900 dark:text-white"
            >
              The Journey
            </motion.h3>

            <div className="mt-4">
              {timelineItems.map((item, index) => (
                <TimelineItem
                  key={index}
                  year={item.year}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
