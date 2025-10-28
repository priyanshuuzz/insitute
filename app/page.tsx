import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DemoVideosSection } from "@/components/demo-videos-section"
import { FacultySection } from "@/components/faculty-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ServicesSection } from "@/components/services-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <DemoVideosSection />
      <FacultySection />
      <TestimonialsSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
