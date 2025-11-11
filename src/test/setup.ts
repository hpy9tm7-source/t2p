import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock fetch globally
global.fetch = vi.fn()

// Mock URL.createObjectURL and revokeObjectURL
global.URL.createObjectURL = vi.fn(() => 'mock-url')
global.URL.revokeObjectURL = vi.fn()

// Mock DOM methods
const originalCreateElement = document.createElement
const originalAppendChild = document.body.appendChild
const originalRemoveChild = document.body.removeChild

// Setup navigator mocks before each test
beforeEach(() => {
  // Clear any existing mocks
  vi.clearAllMocks()
  
  // Mock navigator APIs
  Object.defineProperty(navigator, 'share', {
    value: vi.fn(),
    writable: true,
    configurable: true,
  })

  Object.defineProperty(navigator, 'clipboard', {
    value: {
      writeText: vi.fn(),
    },
    writable: true,
    configurable: true,
  })
  
  // Restore DOM methods
  document.createElement = originalCreateElement
  document.body.appendChild = originalAppendChild
  document.body.removeChild = originalRemoveChild
})