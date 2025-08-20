import "@testing-library/jest-dom"
import { jest } from "@jest/globals"

// Make jest available globally
global.jest = jest

// Mock fetch globally
global.fetch = jest.fn()

// Clear mocks before each test
beforeEach(() => {
  fetch.mockClear()
})
