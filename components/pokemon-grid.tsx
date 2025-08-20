"use client"

import { useState } from "react"
import { PokemonCard } from "@/components/pokemon-card"
import { PokemonFilters } from "@/components/pokemon-filters"
import { PokemonPagination } from "@/components/pokemon-pagination"
import { useFavorites } from "@/hooks/use-favorites"
import { usePokemonData } from "@/hooks/use-pokemon-data"
import { Loader2 } from "lucide-react"

export function PokemonGrid() {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  const { favorites, toggleFavorite, isFavorite } = useFavorites()
  const { pokemon, loading, error, totalCount } = usePokemonData({
    page: currentPage,
    searchTerm,
    showFavoritesOnly,
    favorites,
  })

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSearchChange = (term: string) => {
    setSearchTerm(term)
    setCurrentPage(1)
  }

  const handleToggleFavorites = () => {
    setShowFavoritesOnly(!showFavoritesOnly)
    setCurrentPage(1)
    setSearchTerm("")
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive text-lg">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div>
      <PokemonFilters
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavorites={handleToggleFavorites}
        favoritesCount={favorites.length}
      />

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Loading Pokemon...</p>
          </div>
        </div>
      ) : pokemon.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            {showFavoritesOnly
              ? "No favorite Pokemon found. Add some Pokemon to your favorites!"
              : searchTerm
                ? `No Pokemon found matching "${searchTerm}"`
                : "No Pokemon found"}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {pokemon.map((p) => (
              <PokemonCard key={p.id} pokemon={p} isFavorite={isFavorite(p.id)} onToggleFavorite={toggleFavorite} />
            ))}
          </div>

          <PokemonPagination
            currentPage={currentPage}
            totalCount={searchTerm ? pokemon.length : totalCount}
            itemsPerPage={30}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  )
}
