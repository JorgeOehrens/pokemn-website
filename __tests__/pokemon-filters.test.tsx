import { render, screen, fireEvent } from "@testing-library/react"
import { PokemonFilters } from "@/components/pokemon-filters"

describe("PokemonFilters", () => {
  const mockProps = {
    searchTerm: "",
    onSearchChange: jest.fn(),
    showFavoritesOnly: false,
    onToggleFavorites: jest.fn(),
    favoritesCount: 5,
  }

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders search input and favorites button", () => {
    render(<PokemonFilters {...mockProps} />)

    expect(screen.getByPlaceholderText("Search Pokemon by name...")).toBeInTheDocument()
    expect(screen.getByText("Favorites (5)")).toBeInTheDocument()
  })

  it("calls onSearchChange when typing in search input", () => {
    render(<PokemonFilters {...mockProps} />)

    const searchInput = screen.getByPlaceholderText("Search Pokemon by name...")
    fireEvent.change(searchInput, { target: { value: "pikachu" } })

    expect(mockProps.onSearchChange).toHaveBeenCalledWith("pikachu")
  })

  it("calls onToggleFavorites when favorites button is clicked", () => {
    render(<PokemonFilters {...mockProps} />)

    const favoritesButton = screen.getByText("Favorites (5)")
    fireEvent.click(favoritesButton)

    expect(mockProps.onToggleFavorites).toHaveBeenCalled()
  })

  it("displays active state for favorites button", () => {
    render(<PokemonFilters {...mockProps} showFavoritesOnly={true} />)

    const favoritesButton = screen.getByText("Favorites (5)")
    expect(favoritesButton).toHaveClass("bg-red-500")
  })

  it("displays search term in input", () => {
    render(<PokemonFilters {...mockProps} searchTerm="charizard" />)

    const searchInput = screen.getByPlaceholderText("Search Pokemon by name...")
    expect(searchInput).toHaveValue("charizard")
  })
})
