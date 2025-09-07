"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { FiCalendar, FiExternalLink, FiChevronLeft, FiChevronRight, FiHeart, FiYoutube, FiPlay } from "react-icons/fi"

// Event card component
const EventCard = ({ 
  event, 
  index, 
  isVisible 
}: { 
  event: {
    title: string
    description: string
    image: string
    tags: string[]
    gallery?: string
    testimonial?: string
  }
  index: number
  isVisible: boolean
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="overflow-hidden rounded-lg bg-white shadow-lg dark:bg-dark-700"
    >
      {/* Event Image */}
      <div className="relative h-48 w-full overflow-hidden sm:h-64">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      {/* Event Content */}
      <div className="p-6">
        <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
          {event.title}
        </h3>

        <p className="mb-4 text-gray-600 dark:text-gray-300">
          {event.description}
        </p>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap">
          {event.tags.map((tag) => (
            <span 
              key={tag} 
              className="mr-2 mb-2 rounded-full bg-brand-green/20 px-3 py-1 text-xs font-medium text-brand-green dark:bg-brand-green/30 dark:text-brand-green"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex space-x-3">
          {event.gallery && (
            <Link 
              href={event.gallery} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-200 dark:bg-dark-600 dark:text-gray-200 dark:hover:bg-dark-500"
            >
              <FiCalendar className="mr-2 h-4 w-4" />
              Gallery
            </Link>
          )}

          {event.testimonial && (
            <Link 
              href="#testimonials"
              className="flex items-center rounded-full bg-brand-green px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 dark:bg-brand-green dark:hover:bg-primary-600"
            >
              <FiHeart className="mr-2 h-4 w-4" />
              Testimonial
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function EventsSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  // State for carousel
  const [currentPage, setCurrentPage] = useState(0)
  const eventsPerPage = 3

  // Events data
  const events = [
    {
      title: "Elegant Garden Wedding",
      description: "A beautiful outdoor wedding ceremony with 200+ guests, featuring traditional and modern elements seamlessly blended together.",
      image: "/placeholders/placeholder-600x400.svg",
      tags: ["Wedding", "Outdoor", "Traditional", "200+ Guests"],
      gallery: "#gallery",
      testimonial: "testimonial1"
    },
    {
      title: "Corporate Annual Conference",
      description: "Professional conference hosting for a leading tech company, managing multiple speakers and breakout sessions.",
      image: "/placeholders/placeholder-600x400.svg",
      tags: ["Corporate", "Conference", "Tech", "Multi-Session"],
      gallery: "#gallery",
      testimonial: "testimonial2"
    },
    {
      title: "Cultural Celebration",
      description: "Traditional cultural ceremony celebrating community heritage with authentic rituals and modern entertainment.",
      image: "/placeholders/placeholder-600x400.svg",
      tags: ["Cultural", "Traditional", "Community", "Heritage"],
      gallery: "#gallery",
      testimonial: "testimonial3"
    },
    {
      title: "Intimate Anniversary Party",
      description: "A romantic 25th wedding anniversary celebration for 50 close family and friends in an elegant venue.",
      image: "/placeholders/placeholder-600x400.svg",
      tags: ["Anniversary", "Intimate", "Romantic", "Family"],
      gallery: "#gallery",
      testimonial: "testimonial4"
    },
    {
      title: "Graduation Ceremony",
      description: "University graduation ceremony hosting with multiple speakers, award presentations, and student performances.",
      image: "/placeholders/placeholder-600x400.svg",
      tags: ["Graduation", "Academic", "Awards", "Students"],
      gallery: "#gallery",
      testimonial: "testimonial5"
    },
    {
      title: "Product Launch Event",
      description: "High-energy product launch event with live demonstrations, guest speakers, and networking opportunities.",
      image: "/placeholders/placeholder-600x400.svg",
      tags: ["Product Launch", "Business", "Networking", "Live Demo"],
      gallery: "#gallery",
      testimonial: "testimonial6"
    }
  ]

  // Calculate total pages
  const totalPages = Math.ceil(events.length / eventsPerPage)

  // Get current events
  const currentEvents = events.slice(
    currentPage * eventsPerPage,
    (currentPage + 1) * eventsPerPage
  )

  // Pagination handlers
  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  return (
    <section id="events" className="relative bg-gray-50 py-20 dark:bg-dark-800 md:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="events-pattern" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M 0 12.5 L 12.5 0 L 25 12.5 L 12.5 25 Z" fill="none" stroke="#9cca9c" strokeWidth="0.3"/>
              <circle cx="12.5" cy="12.5" r="2" fill="#9cca9c" opacity="0.1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#events-pattern)" />
        </svg>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-20 left-20 h-10 w-10 rounded-full border border-brand-green/10 dark:border-brand-green/20 bg-brand-green/5 dark:bg-brand-green/10"
        />
        <motion.div
          animate={{ 
            rotate: [360, 0],
            scale: [1, 0.8, 1]
          }}
          transition={{ 
            duration: 18, 
            repeat: Infinity, 
            ease: "linear",
            delay: 5
          }}
          className="absolute bottom-20 right-20 h-8 w-8 rounded-lg border border-primary-500/10 dark:border-primary-500/20 bg-primary-500/5 dark:bg-primary-500/10"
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
            Featured Events
          </h2>
          <div className="mx-auto h-1 w-20 bg-brand-green dark:bg-brand-green"></div>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
            Here are some of recent events that showcase expertise in creating
            memorable ceremonies and seamless event coordination.
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="mb-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {currentEvents.map((event, index) => (
            <EventCard 
              key={event.title} 
              event={event} 
              index={index}
              isVisible={isInView}
            />
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={prevPage}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition-colors hover:bg-gray-100 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600"
            aria-label="Previous page"
          >
            <FiChevronLeft className="h-5 w-5" />
          </button>

          <div className="text-sm text-gray-600 dark:text-gray-300">
            Page {currentPage + 1} of {totalPages}
          </div>

          <button
            onClick={nextPage}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition-colors hover:bg-gray-100 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600"
            aria-label="Next page"
          >
            <FiChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* View All Events & YouTube Channel */}
        <div className="mt-12 text-center">
          <div className="flex flex-col items-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Link
              href="#contact"
              className="inline-flex items-center rounded-full bg-brand-green px-6 py-3 font-medium text-white transition-colors hover:bg-primary-700 dark:bg-brand-green dark:hover:bg-primary-600"
            >
              Book Your Event
              <FiExternalLink className="ml-2 h-5 w-5" />
            </Link>
            <a
              href="https://youtube.com/@alfacilitate"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-red-600 px-6 py-3 font-medium text-white transition-colors hover:bg-red-700"
            >
              <FiYoutube className="mr-2 h-5 w-5" />
              Subscribe to YouTube
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
