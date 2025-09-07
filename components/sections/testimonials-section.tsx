"use client"

import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { FiChevronLeft, FiChevronRight, FiMessageSquare } from "react-icons/fi"

// Testimonial card component
const TestimonialCard = ({ 
  testimonial, 
  isActive 
}: { 
  testimonial: {
    quote: string
    name: string
    position: string
    company: string
    image: string
  }
  isActive: boolean
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.9 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${isActive ? 'z-10' : 'z-0 pointer-events-none'}`}
    >
      <div className="flex h-full flex-col items-center justify-center rounded-lg bg-white p-8 shadow-lg dark:bg-dark-700 md:p-10">
        <div className="mb-6 text-center">
          <div className="relative mx-auto mb-6 h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-md dark:border-dark-600">
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              width={80}
              height={80}
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mb-6 text-lg italic text-gray-600 dark:text-gray-300 md:text-xl">
            "{testimonial.quote}"
          </p>
        </div>

        <div className="text-center">
          <h4 className="text-lg font-bold text-gray-900 dark:text-white">
            {testimonial.name}
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {testimonial.position}, {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function TestimonialsSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  // State for carousel
  const [activeIndex, setActiveIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  // Testimonials data for MC services
  const testimonials = [
    {
      quote: "al facilitate made our wedding absolutely perfect! Their attention to detail and seamless coordination ensured everything ran smoothly. The MC was charismatic, professional, and made our special day truly memorable. Highly recommended!",
      name: "Sarah & Michael",
      position: "Wedding Couple",
      company: "Garden Wedding 2024",
      image: "/images/testimonials/avatar1.svg"
    },
    {
      quote: "We hired al facilitate for our annual corporate conference and couldn't be happier. Their professional MC services and event coordination expertise helped us host a successful event with 300+ attendees. Exceptional service!",
      name: "James Mwalimu",
      position: "Event Manager",
      company: "Tech Solutions Ltd",
      image: "/images/testimonials/avatar2.svg"
    },
    {
      quote: "The cultural celebration they hosted for our community was outstanding. They understood our traditions perfectly and created an authentic yet modern experience. Their multilingual MC skills bridged generations beautifully.",
      name: "Fatuma Hassan",
      position: "Community Leader",
      company: "Heritage Foundation",
      image: "/images/testimonials/avatar3.svg"
    },
    {
      quote: "al facilitate transformed our product launch event into a huge success. Their energy, professionalism, and ability to engage the audience made all the difference. We've already booked them for our next event!",
      name: "David Kimaro",
      position: "Marketing Director",
      company: "Innovation Hub",
      image: "/images/testimonials/avatar4.svg"
    },
  ]

  // Autoplay functionality
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (autoplay) {
      interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length)
      }, 5000)
    }

    return () => clearInterval(interval)
  }, [autoplay, testimonials.length])

  // Navigation handlers
  const nextTestimonial = () => {
    setAutoplay(false)
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setAutoplay(false)
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Indicator click handler
  const goToTestimonial = (index: number) => {
    setAutoplay(false)
    setActiveIndex(index)
  }

  return (
    <section id="testimonials" className="bg-gray-50 py-20 dark:bg-dark-800 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Testimonials
          </h2>
          <div className="mx-auto h-1 w-20 bg-brand-green dark:bg-brand-green"></div>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
            What our clients say about our MC services and event coordination.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="mx-auto max-w-4xl">
          <div className="relative h-96 md:h-80">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={testimonial.name}
                  testimonial={testimonial}
                  isActive={index === activeIndex}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={prevTestimonial}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg transition-all hover:bg-gray-100 hover:scale-105 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft className="h-6 w-6" />
            </button>

            {/* Indicators */}
            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`h-3 w-3 rounded-full transition-all ${
                    index === activeIndex
                      ? 'bg-brand-green scale-125 dark:bg-brand-green'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg transition-all hover:bg-gray-100 hover:scale-105 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600"
              aria-label="Next testimonial"
            >
              <FiChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
