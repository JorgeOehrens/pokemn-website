"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Heart, Search } from "lucide-react"
import { cn } from "@/lib/utils"

interface PokemonFiltersProps {
  searchTerm: string
  onSearchChange: (term: string) => void
  showFavoritesOnly: boolean
  onToggleFavorites: () => void
  favoritesCount: number
}

export function PokemonFilters({
  searchTerm,
  onSearchChange,
  showFavoritesOnly,
  onToggleFavorites,
  favoritesCount,
}: PokemonFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
              placeholder="Search Pokemon by name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      <Button
        variant={showFavoritesOnly ? "default" : "outline"}
        onClick={onToggleFavorites}
        className={cn("flex items-center gap-2", showFavoritesOnly && "bg-red-500 hover:bg-red-600")}
      >
        <Heart className={cn("w-4 h-4", showFavoritesOnly && "fill-current")} />
        Favorites ({favoritesCount})
      </Button>
    </div>
  )
}
