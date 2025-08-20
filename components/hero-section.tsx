import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FloatingPokeballs } from "@/components/floating-pokeballs"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 to-secondary/10 py-20 px-4 overflow-hidden">
      <FloatingPokeballs />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="mb-8">
          <img
            src="/placeholder.svg?height=300&width=400"
            alt="Iconic Pokemon"
            className="mx-auto rounded-lg shadow-2xl"
          />
        </div>

        <h1 className="font-serif font-black text-4xl md:text-6xl text-foreground mb-6">¡Hazte con todos!</h1>

        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Explora el increíble mundo Pokémon con nuestra moderna Pokédex. Descubre información detallada sobre todos tus
          Pokémon favoritos, sus tipos, habilidades y mucho más.
        </p>

        <div className="flex justify-center">
          <Button
            asChild
            size="lg"
            className="text-xl px-12 py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <Link href="/pokegrid">🚀 COMENZAR</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
