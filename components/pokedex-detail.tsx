"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Heart, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { POKEMON_TYPE_COLORS } from "@/lib/pokemon-types"
import { useFavorites } from "@/hooks/use-favorites"

interface PokedexDetailProps {
  pokemon: any
  species: any
}

export function PokedexDetail({ pokemon, species }: PokedexDetailProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const images = [
    pokemon.sprites.other["official-artwork"].front_default,
    pokemon.sprites.front_default,
    pokemon.sprites.back_default,
    pokemon.sprites.front_shiny,
    pokemon.sprites.back_shiny,
  ].filter(Boolean)

  const description =
    species.flavor_text_entries.find((entry: any) => entry.language.name === "en")?.flavor_text.replace(/\f/g, " ") ||
    "No description available."

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const formatHeight = (height: number) => {
    const meters = height / 10
    const feet = Math.floor(meters * 3.28084)
    const inches = Math.round((meters * 3.28084 - feet) * 12)
    return `${feet}'${inches.toString().padStart(2, "0")}"`
  }

  const formatWeight = (weight: number) => {
    const kg = weight / 10
    const lbs = Math.round(kg * 2.20462)
    return `${lbs} lbs`
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="mb-6">
        <Button asChild variant="outline" className="mb-4 bg-transparent">
          <Link href="/pokegrid">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Grid
          </Link>
        </Button>
      </div>

      <Card className="overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardHeader className="bg-primary text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-primary-foreground text-primary rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg">
                {pokemon.id.toString().padStart(3, "0")}
              </div>
              <div>
                <h1 className="font-serif font-bold text-3xl capitalize">{pokemon.name}</h1>
                <p className="text-primary-foreground/80">
                  {species.genera?.find((genus: any) => genus.language.name === "en")?.genus || "Pokemon"}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleFavorite(pokemon.id)}
              className={cn(
                "text-primary-foreground hover:bg-primary-foreground/20",
                isFavorite(pokemon.id) && "text-red-300",
              )}
            >
              <Heart className={cn("w-6 h-6", isFavorite(pokemon.id) && "fill-current")} />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="relative bg-muted/30 rounded-lg p-6 text-center">
                <img
                  src={images[currentImageIndex] || "/placeholder.svg"}
                  alt={pokemon.name}
                  className="w-48 h-48 mx-auto object-contain"
                />

                {images.length > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-4">
                    <Button variant="outline" size="sm" onClick={prevImage}>
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground">
                      {currentImageIndex + 1} / {images.length}
                    </span>
                    <Button variant="outline" size="sm" onClick={nextImage}>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-serif font-bold text-lg mb-2">Tipos</h3>
                  <div className="flex gap-2">
                    {pokemon.types.map((type: any) => (
                      <Badge
                        key={type.type.name}
                        className={cn(
                          "text-white font-medium text-sm px-4 py-1",
                          POKEMON_TYPE_COLORS[type.type.name] || "bg-gray-400",
                        )}
                      >
                        {type.type.name.toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-foreground">HT</div>
                    <div className="text-lg font-medium">{formatHeight(pokemon.height)}</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-foreground">WT</div>
                    <div className="text-lg font-medium">{formatWeight(pokemon.weight)}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-serif font-bold text-lg mb-3">Descripción</h3>
                <div className="bg-secondary/20 rounded-lg p-4 border-l-4 border-secondary">
                  <p className="text-foreground leading-relaxed">{description}</p>
                </div>
              </div>

              <div>
                <h3 className="font-serif font-bold text-lg mb-3">Estadisticas </h3>
                <div className="space-y-3">
                  {pokemon.stats.map((stat: any) => (
                    <div key={stat.stat.name} className="flex items-center gap-4">
                      <div className="w-20 text-sm font-medium capitalize">{stat.stat.name.replace("-", " ")}</div>
                      <div className="w-12 text-sm font-bold">{stat.base_stat}</div>
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min((stat.base_stat / 255) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif font-bold text-lg mb-3">Habilidades</h3>
                <div className="flex flex-wrap gap-2">
                  {pokemon.abilities.map((ability: any) => (
                    <Badge key={ability.ability.name} variant="outline" className="capitalize">
                      {ability.ability.name.replace("-", " ")}
                      {ability.is_hidden && " (Hidden)"}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <Button asChild variant="outline">
              <Link
                href={`/pokedex/${pokemon.id - 1}`}
                className={pokemon.id === 1 ? "pointer-events-none opacity-50" : ""}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Anterior
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={`/pokedex/${pokemon.id + 1}`}>
                Siguiente
                <ChevronRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
