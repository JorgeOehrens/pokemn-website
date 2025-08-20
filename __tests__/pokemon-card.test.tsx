import type React from "react"
import { render, screen, fireEvent } from "@testing-library/react"
import { PokemonCard } from "@/components/pokemon-card"

jest.mock("next/link", () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href} data-testid="pokemon-link">
      {children}
    </a>
  )
})

const mockPokemon = {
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
}

describe("PokemonCard", () => {
  const mockToggleFavorite = jest.fn()

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders pokemon information correctly", () => {
    render(<PokemonCard pokemon={mockPokemon} isFavorite={false} onToggleFavorite={mockToggleFavorite} />)

    expect(screen.getByText("pikachu")).toBeInTheDocument()
    expect(screen.getByText("#025")).toBeInTheDocument()
    expect(screen.getByText("electric")).toBeInTheDocument()
  })

  it("displays favorite state correctly", () => {
    render(<PokemonCard pokemon={mockPokemon} isFavorite={true} onToggleFavorite={mockToggleFavorite} />)

    const heartButton = screen.getByRole("button")
    expect(heartButton).toHaveClass("text-red-500")
  })

  it("calls toggle favorite when heart button is clicked", () => {
    render(<PokemonCard pokemon={mockPokemon} isFavorite={false} onToggleFavorite={mockToggleFavorite} />)

    const heartButton = screen.getByRole("button")
    fireEvent.click(heartButton)

    expect(mockToggleFavorite).toHaveBeenCalledWith(25)
  })

  it("links to correct pokedex page", () => {
    render(<PokemonCard pokemon={mockPokemon} isFavorite={false} onToggleFavorite={mockToggleFavorite} />)

    const link = screen.getByTestId("pokemon-link")
    expect(link).toHaveAttribute("href", "/pokedex/25")
  })

  it("displays pokemon image with correct alt text", () => {
    render(<PokemonCard pokemon={mockPokemon} isFavorite={false} onToggleFavorite={mockToggleFavorite} />)

    const image = screen.getByAltText("pikachu")
    expect(image).toHaveAttribute("src", "pikachu-artwork.png")
  })
})
