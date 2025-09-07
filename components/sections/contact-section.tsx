"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { FiSend, FiMail, FiMapPin, FiPhone, FiCalendar, FiClock } from "react-icons/fi"
import Lottie from "lottie-react"
import successAnimation from "@/public/success-animation.json"
import emailjs from '@emailjs/browser'

// Form input component
const FormInput = ({ 
  label, 
  name, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  error,
  required = false,
  textarea = false
}: { 
  label: string
  name: string
  type?: string
  placeholder: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  error?: string
  required?: boolean
  textarea?: boolean
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={5}
          className={`w-full rounded-lg border bg-white px-4 py-2 text-gray-700 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/50 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-200 dark:focus:border-brand-green dark:focus:ring-brand-green/50 ${
            error ? 'border-red-500 dark:border-red-500' : 'border-gray-300'
          }`}
          required={required}
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-lg border bg-white px-4 py-2 text-gray-700 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/50 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-200 dark:focus:border-brand-green dark:focus:ring-brand-green/50 ${
            error ? 'border-red-500 dark:border-red-500' : 'border-gray-300'
          }`}
          required={required}
        />
      )}

      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}

// Social link component
const SocialLink = ({ 
  href, 
  icon, 
  label 
}: { 
  href: string
  icon: React.ReactNode
  label: string
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center rounded-lg bg-white p-4 shadow-md transition-transform hover:-translate-y-1 dark:bg-dark-700"
      aria-label={label}
    >
      <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand-green/20 text-brand-green dark:bg-brand-green/30 dark:text-brand-green">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-medium text-gray-900 dark:text-white">{label}</h3>
      </div>
    </a>
  )
}

export default function ContactSection() {
  const sectionRef = useRef(null)
  const formRef = useRef<HTMLFormElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  // Initialize EmailJS
  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ''
    emailjs.init(publicKey)
  }, [])

  // Form state
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    guestCount: "",
    message: ""
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState("")

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    // Map form field names to state keys
    const fieldToStateMap: Record<string, string> = {
      'from_name': 'name',
      'from_email': 'email',
      'phone': 'phone',
      'event_type': 'eventType',
      'event_date': 'eventDate',
      'guest_count': 'guestCount',
      'message': 'message'
    }

    const stateKey = fieldToStateMap[name] || name
    setFormState((prev) => ({ ...prev, [stateKey]: value }))

    // Clear error when user types - use the mapped state key for errors
    if (errors[stateKey]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[stateKey]
        return newErrors
      })
    }
  }

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formState.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formState.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formState.phone.trim()) {
      newErrors.phone = "Phone number is required"
    }

    if (!formState.eventType.trim()) {
      newErrors.eventType = "Event type is required"
    }

    if (!formState.message.trim()) {
      newErrors.message = "Message is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError("")

    if (validateForm() && formRef.current) {
      setIsSubmitting(true)

      // EmailJS service and template IDs from environment variables
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || ''
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || ''
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ''

      // Log the EmailJS configuration for debugging
      console.log('EmailJS Configuration:', { 
        serviceId, 
        templateId, 
        publicKey: publicKey ? '***' : 'missing', // Don't log the actual key for security
        formData: formRef.current ? 'Form data available' : 'Form data missing'
      })

      // Log form field values for debugging
      const formData = new FormData(formRef.current)
      console.log('Form field values:')
      // Use Array.from instead of for...of to avoid TypeScript iteration issues
      Array.from(formData.entries()).forEach(([key, value]) => {
        console.log(`${key}: ${value}`)
      })

      // Send email using EmailJS
      emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
        .then((response) => {
          console.log('Email sent successfully:', response)
          setIsSubmitting(false)
          setIsSubmitted(true)
          setFormState({
            name: "",
            email: "",
            phone: "",
            eventType: "",
            eventDate: "",
            guestCount: "",
            message: ""
          })

          // Reset submission status after 5 seconds
          setTimeout(() => {
            setIsSubmitted(false)
          }, 5000)
        })
        .catch((error) => {
          console.error('Email sending failed:', error)
          console.error('Error details:', error.text || 'No error text available')
          setIsSubmitting(false)

          // Provide a more specific error message based on the error
          let errorMessage = "Failed to send your message. Please try again later."

          if (error.text) {
            if (error.text.includes("service_id")) {
              errorMessage = "Email service configuration error. Please contact the site administrator."
            } else if (error.text.includes("template_id")) {
              errorMessage = "Email template configuration error. Please contact the site administrator."
            } else if (error.text.includes("public_key")) {
              errorMessage = "Authentication error. Please contact the site administrator."
            } else if (error.text.includes("network")) {
              errorMessage = "Network error. Please check your internet connection and try again."
            }
          }

          setSubmitError(errorMessage)
        })
    }
  }

  // Social links data
  const socialLinks = [
    {
      href: "mailto:info@alfacilitate.com",
      icon: <FiMail className="h-5 w-5" />,
      label: "Email Us"
    },
    {
      href: "tel:+255123456789",
      icon: <FiPhone className="h-5 w-5" />,
      label: "Call Us"
    },
    {
      href: "#events",
      icon: <FiCalendar className="h-5 w-5" />,
      label: "View Events"
    },
    {
      href: "#about",
      icon: <FiClock className="h-5 w-5" />,
      label: "About Us"
    }
  ]

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Book Your Event
          </h2>
          <div className="mx-auto h-1 w-20 bg-brand-green dark:bg-brand-green"></div>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
            Ready to create an unforgettable experience? Let's discuss your event and how we can make it perfect!
          </p>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-lg bg-white p-6 shadow-lg dark:bg-dark-700 md:p-8"
          >
            <h3 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
              Event Inquiry Form
            </h3>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="mb-4 h-40 w-40">
                  <Lottie animationData={successAnimation} loop={false} />
                </div>
                <h4 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                  Inquiry Sent!
                </h4>
                <p className="text-center text-gray-600 dark:text-gray-300">
                  Thank you for your event inquiry. We'll get back to you within 24 hours to discuss your special occasion.
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit}>
                <div className="grid gap-4 md:grid-cols-2">
                  <FormInput
                    label="Name"
                    name="from_name"
                    placeholder="Your full name"
                    value={formState.name}
                    onChange={handleChange}
                    error={errors.name}
                    required
                  />

                  <FormInput
                    label="Email"
                    name="from_email"
                    type="email"
                    placeholder="Your email address"
                    value={formState.email}
                    onChange={handleChange}
                    error={errors.email}
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <FormInput
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="Your phone number"
                    value={formState.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    required
                  />

                  <FormInput
                    label="Event Type"
                    name="event_type"
                    placeholder="Wedding, Corporate, etc."
                    value={formState.eventType}
                    onChange={handleChange}
                    error={errors.eventType}
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <FormInput
                    label="Event Date"
                    name="event_date"
                    type="date"
                    placeholder="Preferred event date"
                    value={formState.eventDate}
                    onChange={handleChange}
                  />

                  <FormInput
                    label="Guest Count"
                    name="guest_count"
                    placeholder="Approximate number of guests"
                    value={formState.guestCount}
                    onChange={handleChange}
                  />
                </div>

                <FormInput
                  label="Event Details"
                  name="message"
                  placeholder="Tell us about your event vision, special requirements, or any questions you have..."
                  value={formState.message}
                  onChange={handleChange}
                  error={errors.message}
                  required
                  textarea
                />

                {submitError && (
                  <div className="mt-4 rounded-lg bg-red-50 p-3 text-red-600 dark:bg-red-900/30 dark:text-red-400">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 flex w-full items-center justify-center rounded-lg bg-brand-green px-6 py-3 font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-brand-green dark:hover:bg-primary-600"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="mr-2 h-5 w-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend className="mr-2 h-5 w-5" />
                      Send Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="mb-8">
              <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
                Contact Information
              </h3>
              <p className="mb-6 text-gray-600 dark:text-gray-300">
                Ready to create an unforgettable event? Get in touch with us to discuss your vision and how we can bring it to life with our professional MC and event coordination services.
              </p>

              <div className="mb-4 flex items-start">
                <FiMapPin className="mr-3 mt-1 h-5 w-5 text-brand-green dark:text-brand-green" />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Location</h4>
                  <p className="text-gray-600 dark:text-gray-300">Dar es Salaam, Tanzania</p>
                </div>
              </div>

              <div className="flex items-start">
                <FiMail className="mr-3 mt-1 h-5 w-5 text-brand-green dark:text-brand-green" />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Email</h4>
                  <a 
                    href="mailto:info@alfacilitate.com" 
                    className="text-gray-600 transition-colors hover:text-brand-green dark:text-gray-300 dark:hover:text-brand-green"
                  >
                    info@alfacilitate.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
              Connect With Us
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              {socialLinks.map((link) => (
                <SocialLink
                  key={link.label}
                  href={link.href}
                  icon={link.icon}
                  label={link.label}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
