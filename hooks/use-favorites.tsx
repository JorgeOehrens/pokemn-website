"use client"

import { useState, useEffect } from "react"

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set())

  useEffect(() => {
    const savedFavorites = localStorage.getItem("pokemon-favorites")
    if (savedFavorites) {
      setFavorites(new Set(JSON.parse(savedFavorites)))
    }
  }, [])

  const toggleFavorite = (pokemonId: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(pokemonId)) {
        newFavorites.delete(pokemonId)
      } else {
        newFavorites.add(pokemonId)
      }
      localStorage.setItem("pokemon-favorites", JSON.stringify(Array.from(newFavorites)))
      return newFavorites
    })
  }

  const isFavorite = (pokemonId: number) => favorites.has(pokemonId)

  return {
    favorites: Array.from(favorites),
    toggleFavorite,
    isFavorite,
  }
}
