import { Suspense } from "react"
import { HeroSection } from "@/components/hero-section"
import { FeaturedEquipment } from "@/components/featured-equipment"
import { WhyChooseUs } from "@/components/why-choose-us"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <Suspense fallback={<div>Loading...</div>}>
        <FeaturedEquipment />
      </Suspense>
      <WhyChooseUs />
      <TestimonialsSection />
      <CTASection />
    </main>
  )
}
