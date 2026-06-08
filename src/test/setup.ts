import '@testing-library/jest-dom/vitest'
import { beforeEach, afterEach } from 'vitest'

beforeEach(() => {
  localStorage.clear()
  vi.clearAllMocks()
})

afterEach(() => {
  localStorage.clear()
})
