"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { FiPlay, FiYoutube, FiCalendar, FiUsers, FiHeart, FiStar } from "react-icons/fi"

// Video card component
const VideoCard = ({ 
  title, 
  description, 
  thumbnail, 
  youtubeUrl, 
  duration,
  views,
  index 
}: { 
  title: string
  description: string
  thumbnail: string
  youtubeUrl: string
  duration: string
  views: string
  index: number
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer"
      onClick={() => window.open(youtubeUrl, '_blank')}
    >
      <div className="relative overflow-hidden rounded-lg bg-white shadow-lg transition-transform duration-300 hover:scale-105 dark:bg-dark-700">
        {/* Video Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity group-hover:bg-black/50">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-green/90 transition-all group-hover:bg-brand-green group-hover:scale-110">
              <FiPlay className="ml-1 h-8 w-8 text-white" />
            </div>
          </div>
          {/* Duration Badge */}
          <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs text-white">
            {duration}
          </div>
        </div>

        {/* Video Info */}
        <div className="p-4">
          <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white group-hover:text-brand-green">
            {title}
          </h3>
          <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">
            {description}
          </p>
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center">
              <FiYoutube className="mr-1 h-4 w-4" />
              <span>{views} views</span>
            </div>
            <span className="text-brand-green">Watch on YouTube</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Service category component
const ServiceCategory = ({ 
  title, 
  icon, 
  description, 
  delay = 0 
}: { 
  title: string
  icon: React.ReactNode
  description: string
  delay?: number
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-lg bg-white p-6 shadow-md dark:bg-dark-700"
    >
      <div className="mb-4 flex items-center">
        <div className="mr-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-green/20 text-brand-green dark:bg-brand-green/30 dark:text-brand-green">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </motion.div>
  )
}

export default function ServicesSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  // Video content data
  const videos = [
    {
      title: "Elegant Garden Wedding Ceremony",
      description: "Watch how we orchestrated a beautiful outdoor wedding with 200+ guests, seamlessly blending traditional and modern elements.",
      thumbnail: "/placeholders/placeholder-600x400.svg",
      youtubeUrl: "https://youtube.com/watch?v=example1",
      duration: "8:45",
      views: "2.3K"
    },
    {
      title: "Corporate Annual Conference",
      description: "Professional conference hosting for a leading tech company, managing multiple speakers and breakout sessions.",
      thumbnail: "/placeholders/placeholder-600x400.svg",
      youtubeUrl: "https://youtube.com/watch?v=example2",
      duration: "12:30",
      views: "1.8K"
    },
    {
      title: "Cultural Celebration Highlights",
      description: "Traditional cultural ceremony celebrating community heritage with authentic rituals and modern entertainment.",
      thumbnail: "/placeholders/placeholder-600x400.svg",
      youtubeUrl: "https://youtube.com/watch?v=example3",
      duration: "6:20",
      views: "3.1K"
    },
    {
      title: "Intimate Anniversary Party",
      description: "A romantic 25th wedding anniversary celebration for 50 close family and friends in an elegant venue.",
      thumbnail: "/placeholders/placeholder-600x400.svg",
      youtubeUrl: "https://youtube.com/watch?v=example4",
      duration: "5:15",
      views: "1.2K"
    },
    {
      title: "Graduation Ceremony",
      description: "University graduation ceremony hosting with multiple speakers, award presentations, and student performances.",
      thumbnail: "/placeholders/placeholder-600x400.svg",
      youtubeUrl: "https://youtube.com/watch?v=example5",
      duration: "15:40",
      views: "4.5K"
    },
    {
      title: "Product Launch Event",
      description: "High-energy product launch event with live demonstrations, guest speakers, and networking opportunities.",
      thumbnail: "/placeholders/placeholder-600x400.svg",
      youtubeUrl: "https://youtube.com/watch?v=example6",
      duration: "10:25",
      views: "2.7K"
    }
  ]

  // Service categories
  const serviceCategories = [
    {
      title: "Wedding MC Services",
      icon: <FiHeart className="h-6 w-6" />,
      description: "Professional wedding ceremony hosting with seamless coordination and charismatic presentation."
    },
    {
      title: "Corporate Events",
      icon: <FiUsers className="h-6 w-6" />,
      description: "Expert conference hosting, award ceremonies, and corporate event coordination."
    },
    {
      title: "Special Occasions",
      icon: <FiStar className="h-6 w-6" />,
      description: "Memorable celebrations for birthdays, anniversaries, graduations, and community events."
    },
    {
      title: "Event Coordination",
      icon: <FiCalendar className="h-6 w-6" />,
      description: "Complete event planning and coordination services from concept to execution."
    }
  ]

  return (
    <section id="services" className="relative py-20 md:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="services-pattern" width="15" height="15" patternUnits="userSpaceOnUse">
              <circle cx="7.5" cy="7.5" r="1" fill="#9cca9c" opacity="0.2"/>
              <circle cx="7.5" cy="7.5" r="3" fill="none" stroke="#9cca9c" strokeWidth="0.2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#services-pattern)" />
        </svg>
      </div>

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            x: [0, 30, 0],
            y: [0, -15, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-32 left-32 h-8 w-8 rounded-full bg-brand-green/15 dark:bg-brand-green/25"
        />
        <motion.div
          animate={{ 
            x: [0, -25, 0],
            y: [0, 20, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 3
          }}
          className="absolute bottom-32 right-32 h-6 w-6 rounded-full bg-primary-500/15 dark:bg-primary-500/25"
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
            Services & Video Gallery
          </h2>
          <div className="mx-auto h-1 w-20 bg-brand-green dark:bg-brand-green"></div>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
            Discover comprehensive MC services and watch our work in action through our video gallery.
          </p>
        </motion.div>

        {/* Service Categories */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {serviceCategories.map((category, index) => (
            <ServiceCategory
              key={category.title}
              title={category.title}
              icon={category.icon}
              description={category.description}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Video Gallery */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-8 text-center"
          >
            <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
              Watch Our Work
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              See  MC services in action through  YouTube video gallery
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video, index) => (
              <VideoCard
                key={video.title}
                title={video.title}
                description={video.description}
                thumbnail={video.thumbnail}
                youtubeUrl={video.youtubeUrl}
                duration={video.duration}
                views={video.views}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* YouTube Channel Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <a
            href="https://youtube.com/@alfacilitate"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-red-600 px-8 py-4 font-medium text-white transition-all hover:bg-red-700 hover:scale-105"
          >
            <FiYoutube className="mr-3 h-6 w-6" />
            Subscribe to  YouTube Channel
          </a>
        </motion.div>
      </div>
    </section>
  )
}