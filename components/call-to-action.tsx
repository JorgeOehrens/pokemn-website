import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CallToAction() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif font-bold text-3xl md:text-4xl mb-6">¿Listo para ser un Maestro Pokémon?</h2>

        <p className="text-lg mb-8 opacity-90 leading-relaxed">
          Únete a miles de entrenadores explorando el universo Pokémon. Busca, descubre y aprende sobre más de 1000 especies de Pokémon.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-3">
            <Link href="/pokegrid">Explorar PokeGrid</Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="text-lg px-8 py-3 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
          >
            <Link href="/pokedex">Buscar en Pokédex</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
