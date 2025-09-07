"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { FiBriefcase, FiCalendar } from "react-icons/fi"

// Experience item component
const ExperienceItem = ({ 
  experience, 
  index, 
  isLastItem 
}: { 
  experience: {
    title: string
    company: string
    location: string
    period: string
    description: string[]
    technologies: string[]
  }
  index: number
  isLastItem: boolean
}) => {
  const itemRef = useRef(null)
  const isInView = useInView(itemRef, { once: true, margin: "-100px" })

  // Alternate left and right for desktop view
  const isEven = index % 2 === 0

  return (
    <div ref={itemRef} className="relative">
      {/* Timeline line */}
      {!isLastItem && (
        <div className="absolute left-8 top-0 h-full w-0.5 bg-gray-200 dark:bg-gray-700 md:left-1/2 md:-ml-0.5"></div>
      )}

      <div className="relative md:flex md:justify-between">
        {/* Date for desktop (left side for even, right side for odd) */}
        <div className={`hidden md:block md:w-5/12 ${isEven ? 'md:text-right' : 'md:order-last'}`}>
          {isEven && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="mr-8 py-4"
            >
              <div className="flex items-center justify-end">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {experience.period}
                </span>
                <FiCalendar className="ml-2 h-4 w-4 text-brand-green dark:text-brand-green" />
              </div>
              <div className="mt-1 text-right text-sm text-gray-500 dark:text-gray-400">
                {experience.location}
              </div>
            </motion.div>
          )}
        </div>

        {/* Timeline dot */}
        <div className="absolute left-8 top-5 flex h-4 w-4 -translate-x-1/2 items-center justify-center md:left-1/2">
          <div className="h-4 w-4 rounded-full bg-brand-green dark:bg-brand-green"></div>
        </div>

        {/* Content (always on right for mobile, alternating for desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`ml-12 pb-8 md:w-5/12 md:pb-16 ${!isEven && 'md:ml-0'}`}
        >
          <div className="rounded-lg bg-white p-6 shadow-md dark:bg-dark-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {experience.title}
            </h3>
            <h4 className="mb-4 text-lg font-semibold text-brand-green dark:text-brand-green">
              {experience.company}
            </h4>

            {/* Date for mobile */}
            <div className="mb-4 flex items-center md:hidden">
              <FiCalendar className="mr-2 h-4 w-4 text-gray-500 dark:text-gray-400" />
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {experience.period} | {experience.location}
              </span>
            </div>

            {/* Description */}
            <ul className="mb-4 space-y-2 text-gray-600 dark:text-gray-300">
              {experience.description.map((item, i) => (
                <li key={i} className="flex">
                  <span className="mr-2 text-brand-green dark:text-brand-green">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Technologies */}
            <div className="flex flex-wrap">
              {experience.technologies.map((tech) => (
                <span 
                  key={tech} 
                  className="mr-2 mb-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-800 dark:bg-dark-600 dark:text-gray-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Date for desktop (right side for odd) */}
        <div className={`hidden md:block md:w-5/12 ${!isEven ? 'md:text-left' : 'md:order-first'}`}>
          {!isEven && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
              className="ml-8 py-4"
            >
              <div className="flex items-center">
                <FiCalendar className="mr-2 h-4 w-4 text-brand-green dark:text-brand-green" />
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {experience.period}
                </span>
              </div>
              <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {experience.location}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ExperienceSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  // Experience data for MC career
  const experiences = [
    {
      title: "Senior Master of Ceremony",
      company: "al facilitate",
      location: "Tanzania",
      period: "2022 – Present",
      description: [
        "Lead MC for high-profile weddings, corporate events, and special occasions.",
        "Coordinate with event planners, vendors, and clients to ensure seamless execution.",
        "Manage event timelines and handle unexpected situations with professionalism.",
        "Provide multilingual MC services in Swahili, English, and local dialects."
      ],
      technologies: ["Event Coordination", "Public Speaking", "Multilingual MC", "Crisis Management", "Timeline Management"]
    },
    {
      title: "Event Coordinator & MC",
      company: "Premier Events Tanzania",
      location: "Tanzania",
      period: "2020 – 2022",
      description: [
        "Hosted over 100 weddings, corporate events, and community celebrations.",
        "Developed comprehensive event coordination packages for clients.",
        "Trained junior MCs and event coordinators in best practices.",
        "Built strong relationships with local vendors and venues."
      ],
      technologies: ["Wedding MC", "Corporate Events", "Team Training", "Vendor Relations", "Community Events"]
    },
    {
      title: "Community Event Host",
      company: "Local Community Organizations",
      location: "Tanzania",
      period: "2018 – 2020",
      description: [
        "Volunteered as MC for community celebrations and cultural events.",
        "Organized youth engagement programs and educational workshops.",
        "Facilitated cultural ceremonies and traditional celebrations.",
        "Developed public speaking skills through diverse event hosting."
      ],
      technologies: ["Community Engagement", "Cultural Events", "Youth Programs", "Public Speaking", "Event Planning"]
    }
  ]

  return (
    <section id="experience" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Our Experience
          </h2>
          <div className="mx-auto h-1 w-20 bg-brand-green dark:bg-brand-green"></div>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
            Our professional journey in event coordination and master of ceremony services
            across Tanzania and beyond.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative mt-16">
          {experiences.map((experience, index) => (
            <ExperienceItem
              key={index}
              experience={experience}
              index={index}
              isLastItem={index === experiences.length - 1}
            />
          ))}
        </div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="mb-6 flex flex-col items-center justify-center space-y-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Get In Touch</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="mailto:info@alfacilitate.com" 
                className="inline-flex items-center rounded-full bg-brand-green px-6 py-3 font-medium text-white transition-colors hover:bg-primary-700"
              >
                <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                Email Us
              </a>
              <a 
                href="tel:+255123456789" 
                className="inline-flex items-center rounded-full bg-gray-800 px-6 py-3 font-medium text-white transition-colors hover:bg-gray-900"
              >
                <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                Call Us
              </a>
              <a 
                href="#contact"
                className="inline-flex items-center rounded-full bg-primary-600 px-6 py-3 font-medium text-white transition-colors hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600"
              >
                <FiBriefcase className="mr-2 h-5 w-5" />
                Book Event
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
