"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { POKEMON_TYPE_COLORS } from "@/lib/pokemon-types"
import { cn } from "@/lib/utils"

interface FeaturedPokemonData {
  id: number
  name: string
  image: string
  types: string[]
  description: string
}

const FEATURED_POKEMON_IDS = [25, 6, 9, 150, 448, 445]

export function FeaturedPokemon() {
  const [featuredPokemon, setFeaturedPokemon] = useState<FeaturedPokemonData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedPokemon = async () => {
      try {
        const pokemonPromises = FEATURED_POKEMON_IDS.map(async (id) => {
          const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
          const pokemon = await response.json()

          const speciesResponse = await fetch(pokemon.species.url)
          const species = await speciesResponse.json()

          const englishDescription =
            species.flavor_text_entries
              .find((entry: any) => entry.language.name === "en")
              ?.flavor_text.replace(/\f/g, " ") || "Descripción no disponible."

          return {
            id: pokemon.id,
            name: pokemon.name,
            image: pokemon.sprites.other["official-artwork"].front_default,
            types: pokemon.types.map((type: any) => type.type.name),
            description: englishDescription,
          }
        })

        const results = await Promise.all(pokemonPromises)
        setFeaturedPokemon(results)
      } catch (error) {
        console.error("Error fetching featured Pokemon:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedPokemon()
  }, [])

  if (loading) {
    return (
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif font-bold text-3xl text-center mb-12">Pokémon Destacados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <Card key={index} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="w-full h-48 bg-muted rounded-lg mb-4"></div>
                  <div className="h-6 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded mb-4 w-3/4"></div>
                  <div className="h-16 bg-muted rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif font-bold text-3xl text-center mb-12">Pokémon Destacados</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPokemon.map((pokemon) => (
            <Card key={pokemon.id} className="hover:shadow-lg transition-shadow duration-300 group">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <img
                    src={pokemon.image || "/placeholder.svg"}
                    alt={pokemon.name}
                    className="w-32 h-32 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  />

                  <h3 className="font-serif font-bold text-xl capitalize mb-2">{pokemon.name}</h3>

                  <div className="flex justify-center gap-2 mb-4">
                    {pokemon.types.map((type) => (
                      <Badge
                        key={type}
                        className={cn("text-white font-medium", POKEMON_TYPE_COLORS[type] || "bg-gray-400")}
                      >
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">{pokemon.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
