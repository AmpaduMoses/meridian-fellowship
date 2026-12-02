import '@testing-library/jest-dom/vitest'
import { configure } from '@testing-library/react'
import { vi } from 'vitest'

// Full-suite runs load the machine; lazy routes and axe can be slow.
configure({ asyncUtilTimeout: 10000 })
vi.setConfig({ testTimeout: 30000, hookTimeout: 30000 })
