import { Navigation } from "@/components/navigation"
import { PokemonGrid } from "@/components/pokemon-grid"

export default function PokeGridPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="font-serif font-bold text-4xl text-foreground mb-4">Pokemon Grid</h1>
            <p className="text-muted-foreground text-lg">
              Descubre y explora todos los Pokémon. Haz clic en cualquier Pokémon para ver información detallada.
            </p>
          </div>
          <PokemonGrid />
        </div>
      </main>
    </div>
  )
}
