import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['app/frontend/__tests__/**/*.test.{ts,tsx,js,jsx}'],
    setupFiles: 'app/frontend/setupTests.ts',
  },
})
