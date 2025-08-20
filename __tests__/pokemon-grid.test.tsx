import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { PokemonGrid } from "@/components/pokemon-grid"
import { useFavorites } from "@/hooks/use-favorites"
import { usePokemonData } from "@/hooks/use-pokemon-data"

jest.mock("@/hooks/use-favorites")
jest.mock("@/hooks/use-pokemon-data")
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}))

const mockUseFavorites = useFavorites as jest.MockedFunction<typeof useFavorites>
const mockUsePokemonData = usePokemonData as jest.MockedFunction<typeof usePokemonData>

const mockPokemon = [
  {
    id: 25,
    name: "pikachu",
    sprites: {
      front_default: "pikachu.png",
      other: {
        "official-artwork": {
          front_default: "pikachu-artwork.png",
        },
      },
    },
    types: [{ type: { name: "electric" } }],
  },
  {
    id: 1,
    name: "bulbasaur",
    sprites: {
      front_default: "bulbasaur.png",
      other: {
        "official-artwork": {
          front_default: "bulbasaur-artwork.png",
        },
      },
    },
    types: [{ type: { name: "grass" } }, { type: { name: "poison" } }],
  },
]

describe("PokemonGrid", () => {
  beforeEach(() => {
    mockUseFavorites.mockReturnValue({
      favorites: [25],
      toggleFavorite: jest.fn(),
      isFavorite: jest.fn((id) => id === 25),
    })

    mockUsePokemonData.mockReturnValue({
      pokemon: mockPokemon,
      loading: false,
      error: null,
      totalCount: 1000,
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders pokemon grid with pokemon cards", async () => {
    render(<PokemonGrid />)

    await waitFor(() => {
      expect(screen.getByText("pikachu")).toBeInTheDocument()
      expect(screen.getByText("bulbasaur")).toBeInTheDocument()
    })
  })

  it("displays loading state", () => {
    mockUsePokemonData.mockReturnValue({
      pokemon: [],
      loading: true,
      error: null,
      totalCount: 0,
    })

    render(<PokemonGrid />)

    expect(screen.getByText("Loading Pokemon...")).toBeInTheDocument()
  })

  it("displays error state", () => {
    mockUsePokemonData.mockReturnValue({
      pokemon: [],
      loading: false,
      error: "Failed to fetch Pokemon data",
      totalCount: 0,
    })

    render(<PokemonGrid />)

    expect(screen.getByText("Failed to fetch Pokemon data")).toBeInTheDocument()
    expect(screen.getByText("Try Again")).toBeInTheDocument()
  })

  it("filters pokemon by search term", async () => {
    render(<PokemonGrid />)

    const searchInput = screen.getByPlaceholderText("Search Pokemon by name...")
    fireEvent.change(searchInput, { target: { value: "pika" } })

    await waitFor(() => {
      expect(searchInput).toHaveValue("pika")
    })
  })

  it("toggles favorites filter", async () => {
    render(<PokemonGrid />)

    const favoritesButton = screen.getByRole('button', { name: /Favorites.*1/ })
    fireEvent.click(favoritesButton)

    await waitFor(() => {
      expect(mockUsePokemonData).toHaveBeenCalledWith(
        expect.objectContaining({
          showFavoritesOnly: true,
        }),
      )
    })
  })

  it("displays empty state when no pokemon found", () => {
    mockUsePokemonData.mockReturnValue({
      pokemon: [],
      loading: false,
      error: null,
      totalCount: 0,
    })

    render(<PokemonGrid />)

    expect(screen.getByText("No Pokemon found")).toBeInTheDocument()
  })

  it("displays empty favorites message", () => {
    mockUseFavorites.mockReturnValue({
      favorites: [],
      toggleFavorite: jest.fn(),
      isFavorite: jest.fn(() => false),
    })

    mockUsePokemonData.mockReturnValue({
      pokemon: [],
      loading: false,
      error: null,
      totalCount: 0,
    })

    render(<PokemonGrid />)

    const favoritesButton = screen.getByRole('button', { name: /Favorites.*0/ })
    fireEvent.click(favoritesButton)

    expect(screen.getByText("No favorite Pokemon found. Add some Pokemon to your favorites!")).toBeInTheDocument()
  })
})
