import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturedPokemon } from "@/components/featured-pokemon"
import { CallToAction } from "@/components/call-to-action"
import { InterestLinks } from "@/components/interest-links"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />
        <InterestLinks />
      </main>
    </div>
  )
}
