import Link from "next/link"
import { FiPhone, FiMail, FiMapPin, FiCalendar } from "react-icons/fi"

export function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="bg-gray-50 py-12 dark:bg-dark-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">AL - Facilitate</h3>
            <p className="mb-4 text-gray-600 dark:text-gray-300">
              Professional Master of Ceremony specializing in weddings, corporate events, and special occasions. Creating memorable experiences with charisma, professionalism, and seamless event coordination.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Quick Links</h3>
            <ul className="space-y-2">
              {["About", "Services", "Events", "Experience", "Contact"].map((item) => (
                <li key={item}>
                  <Link 
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-600 transition-colors hover:text-brand-green dark:text-gray-300 dark:hover:text-brand-green"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Contact</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>
                <a href="mailto:info@alfacilitate.tz" className="flex items-center transition-colors hover:text-brand-green dark:hover:text-brand-green">
                  <FiMail className="mr-2 h-4 w-4" />
                  info@alfacilitate.com
                </a>
              </li>
              <li>
                <a href="tel:+255123456789" className="flex items-center transition-colors hover:text-brand-green dark:hover:text-brand-green">
                  <FiPhone className="mr-2 h-4 w-4" />
                  +255 123 456 789
                </a>
              </li>
              <li>
                <p className="flex items-center">
                  <FiMapPin className="mr-2 h-4 w-4" />
                  Dar es Salaam, Tanzania
                </p>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Connect</h3>
            <div className="flex space-x-4">
              <a 
                href="mailto:info@alfacilitate.com" 
                className="rounded-full bg-gray-200 p-2 text-gray-700 transition-colors hover:bg-brand-green hover:text-white dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-brand-green dark:hover:text-white"
                aria-label="Email"
              >
                <FiMail className="h-5 w-5" />
              </a>
              <a 
                href="tel:+255123456789" 
                className="rounded-full bg-gray-200 p-2 text-gray-700 transition-colors hover:bg-brand-green hover:text-white dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-brand-green dark:hover:text-white"
                aria-label="Phone"
              >
                <FiPhone className="h-5 w-5" />
              </a>
              <a 
                href="#events" 
                className="rounded-full bg-gray-200 p-2 text-gray-700 transition-colors hover:bg-brand-green hover:text-white dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-brand-green dark:hover:text-white"
                aria-label="Events"
              >
                <FiCalendar className="h-5 w-5" />
              </a>
              <a 
                href="#contact" 
                className="rounded-full bg-gray-200 p-2 text-gray-700 transition-colors hover:bg-brand-green hover:text-white dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-brand-green dark:hover:text-white"
                aria-label="Contact"
              >
                <FiMapPin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-8 text-center dark:border-dark-700">
          <p className="text-gray-600 dark:text-gray-400">
            &copy; {currentYear} Designed & Developed By Digital Surpass
          </p>
        </div>
      </div>
    </footer>
  )
}
