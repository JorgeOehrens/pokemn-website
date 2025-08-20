const nextJest = require("next/jest")

const createJestConfig = nextJest({
  dir: "./",
})

const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  testEnvironment: "jest-environment-jsdom",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
  collectCoverageFrom: [
    "components/**/*.{js,jsx,ts,tsx}",
    "hooks/**/*.{js,jsx,ts,tsx}",
    "!components/ui/**",
    "!**/*.d.ts",
  ],
  testMatch: ["**/__tests__/**/*.(test|spec).(js|jsx|ts|tsx)"],
}

module.exports = createJestConfig(customJestConfig)
