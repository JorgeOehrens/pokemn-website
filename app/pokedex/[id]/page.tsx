import { Navigation } from "@/components/navigation"
import { PokedexDetail } from "@/components/pokedex-detail"
import { notFound } from "next/navigation"

interface PokedexPageProps {
  params: {
    id: string
  }
}

async function getPokemon(id: string) {
  try {
    const pokemonResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
      next: { revalidate: 3600 },
    })

    if (!pokemonResponse.ok) {
      return null
    }

    const pokemon = await pokemonResponse.json()

    const speciesResponse = await fetch(pokemon.species.url, {
      next: { revalidate: 3600 },
    })

    const species = await speciesResponse.json()

    return { pokemon, species }
  } catch (error) {
    console.error("Error fetching Pokemon:", error)
    return null
  }
}

export default async function PokedexPage({ params }: PokedexPageProps) {
  const data = await getPokemon(params.id)

  if (!data) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="py-8">
        <PokedexDetail pokemon={data.pokemon} species={data.species} />
      </main>
    </div>
  )
}

export async function generateMetadata({ params }: PokedexPageProps) {
  const data = await getPokemon(params.id)

  if (!data) {
    return {
      title: "Pokemon Not Found",
    }
  }

  return {
    title: `${data.pokemon.name.charAt(0).toUpperCase() + data.pokemon.name.slice(1)} - Pokedex`,
    description: `Detailed information about ${data.pokemon.name} including stats, types, and abilities.`,
  }
}
