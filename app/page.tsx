'use client'

import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { FeaturedSection } from '@/components/featured-section'
import { TrendingSection } from '@/components/trending-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedSection />
      <TrendingSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
