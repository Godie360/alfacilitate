import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import HeroSection from "@/components/sections/hero-section"
import AboutSection from "@/components/sections/about-section"
import SkillsSection from "@/components/sections/skills-section"
import EventsSection from "@/components/sections/projects-section"
import ExperienceSection from "@/components/sections/experience-section"
import TestimonialsSection from "@/components/sections/testimonials-section"
import ContactSection from "@/components/sections/contact-section"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />

      <div className="flex-grow">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <EventsSection />
        {/* <ExperienceSection /> */}
        <TestimonialsSection />
        <ContactSection />
      </div>

      <Footer />
    </main>
  )
}

