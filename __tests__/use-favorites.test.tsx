import { renderHook, act } from "@testing-library/react"
import { useFavorites } from "@/hooks/use-favorites"

const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}

Object.defineProperty(window, "localStorage", {
  value: mockLocalStorage,
})

describe("useFavorites", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("initializes with empty favorites", () => {
    mockLocalStorage.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useFavorites())

    expect(result.current.favorites).toEqual([])
  })

  it("loads favorites from localStorage", () => {
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify([1, 25, 150]))

    const { result } = renderHook(() => useFavorites())

    expect(result.current.favorites).toEqual([1, 25, 150])
  })

  it("adds pokemon to favorites", () => {
    mockLocalStorage.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useFavorites())

    act(() => {
      result.current.toggleFavorite(25)
    })

    expect(result.current.favorites).toContain(25)
    expect(result.current.isFavorite(25)).toBe(true)
    expect(mockLocalStorage.setItem).toHaveBeenCalledWith("pokemon-favorites", JSON.stringify([25]))
  })

  it("removes pokemon from favorites", () => {
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify([25]))

    const { result } = renderHook(() => useFavorites())

    act(() => {
      result.current.toggleFavorite(25)
    })

    expect(result.current.favorites).not.toContain(25)
    expect(result.current.isFavorite(25)).toBe(false)
    expect(mockLocalStorage.setItem).toHaveBeenCalledWith("pokemon-favorites", JSON.stringify([]))
  })

  it("correctly identifies favorite pokemon", () => {
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify([1, 25, 150]))

    const { result } = renderHook(() => useFavorites())

    expect(result.current.isFavorite(25)).toBe(true)
    expect(result.current.isFavorite(50)).toBe(false)
  })
})
