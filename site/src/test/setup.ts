// テストの共通の準備（vite.config.ts の setupFiles）
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom は scrollTo・scrollIntoView を持たないので、何もしない関数にする（App.tsx のスクロール）
Object.defineProperty(window, 'scrollTo', { value: vi.fn(), writable: true })
Element.prototype.scrollIntoView = vi.fn()

afterEach(() => {
  cleanup()
})
