import { Navigation } from "@/components/navigation"
import { PokemonSearch } from "@/components/pokemon-search"

export default function PokedexPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="font-serif font-bold text-4xl text-foreground mb-4">Pokedex</h1>
            <p className="text-muted-foreground text-lg">Busca cualquier Pokémon para ver información detallada</p>
          </div>
          <PokemonSearch />
        </div>
      </main>
    </div>
  )
}
