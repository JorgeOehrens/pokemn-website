"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { POKEMON_TYPE_COLORS, type Pokemon } from "@/lib/pokemon-types"
import Link from "next/link"

interface PokemonCardProps {
  pokemon: Pokemon
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export function PokemonCard({ pokemon, isFavorite, onToggleFavorite }: PokemonCardProps) {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onToggleFavorite(pokemon.id)
  }

  return (
    <Link href={`/pokedex/${pokemon.id}`}>
      <Card className="hover:shadow-lg transition-all duration-300 group cursor-pointer h-full">
        <CardContent className="p-4">
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleFavoriteClick}
              className={cn("absolute top-0 right-0 z-10 p-2 hover:bg-red-50", isFavorite && "text-red-500")}
            >
              <Heart className={cn("w-4 h-4", isFavorite && "fill-current")} />
            </Button>

            <div className="text-center">
              <div className="mb-4">
                <img
                  src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}
                  alt={pokemon.name}
                  className="w-24 h-24 mx-auto group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
              </div>

              <div className="mb-2">
                <span className="text-sm text-muted-foreground font-medium">
                  #{pokemon.id.toString().padStart(3, "0")}
                </span>
              </div>

              <h3 className="font-serif font-bold text-lg capitalize mb-3 group-hover:text-primary transition-colors">
                {pokemon.name}
              </h3>

              <div className="flex justify-center gap-1 flex-wrap">
                {pokemon.types.map((type) => (
                  <Badge
                    key={type.type.name}
                    className={cn(
                      "text-white font-medium text-xs",
                      POKEMON_TYPE_COLORS[type.type.name] || "bg-gray-400",
                    )}
                  >
                    {type.type.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
