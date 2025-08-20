"use client"

import { useState, useEffect, useMemo } from "react"
import type { Pokemon, PokemonListResponse } from "@/lib/pokemon-types"

interface UsePokemonDataProps {
  page: number
  searchTerm: string
  showFavoritesOnly: boolean
  favorites: number[]
}

export function usePokemonData({ page, searchTerm, showFavoritesOnly, favorites }: UsePokemonDataProps) {
  const [pokemon, setPokemon] = useState<Pokemon[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [totalCount, setTotalCount] = useState(0)

  const POKEMON_PER_PAGE = 30

  const memoizedFavorites = useMemo(() => favorites, [favorites.join(",")])

  useEffect(() => {
    const fetchPokemon = async () => {
      setLoading(true)
      setError(null)

      try {
        if (showFavoritesOnly) {
          if (memoizedFavorites.length === 0) {
            setPokemon([])
            setTotalCount(0)
            setLoading(false)
            return
          }

          const startIndex = (page - 1) * POKEMON_PER_PAGE
          const endIndex = startIndex + POKEMON_PER_PAGE
          const paginatedFavorites = memoizedFavorites.slice(startIndex, endIndex)

          const pokemonPromises = paginatedFavorites.map(async (id) => {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
            return response.json()
          })

          const results = await Promise.all(pokemonPromises)
          setPokemon(results)
          setTotalCount(memoizedFavorites.length)
        } else {
          const offset = (page - 1) * POKEMON_PER_PAGE
          const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_PER_PAGE}&offset=${offset}`)
          const data: PokemonListResponse = await response.json()

          const pokemonPromises = data.results.map(async (pokemon) => {
            const pokemonResponse = await fetch(pokemon.url)
            return pokemonResponse.json()
          })

          const results = await Promise.all(pokemonPromises)
          setPokemon(results)
          setTotalCount(data.count)
        }
      } catch (err) {
        setError("Failed to fetch Pokemon data")
        console.error("Error fetching Pokemon:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchPokemon()
  }, [page, showFavoritesOnly, memoizedFavorites]) // Use memoized favorites instead of raw array

  const filteredPokemon = useMemo(
    () => pokemon.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase())),
    [pokemon, searchTerm],
  )

  return {
    pokemon: filteredPokemon,
    loading,
    error,
    totalCount: showFavoritesOnly ? memoizedFavorites.length : totalCount,
  }
}
