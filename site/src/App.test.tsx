import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderAt } from './test/render.tsx'

describe('ページ内の移動とスクロール', () => {
  beforeEach(() => {
    vi.mocked(window.scrollTo).mockClear()
    vi.mocked(Element.prototype.scrollIntoView).mockClear()
  })

  it('見出しを指定して開くと、その見出しへ移る', () => {
    renderAt('/#apps')

    expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it('見出しへ移った後に絞り込んでも、先頭へは戻さない', async () => {
    const user = userEvent.setup()
    renderAt('/#apps')

    await user.click(screen.getByRole('button', { name: 'WebSocket' }))

    expect(screen.getByRole('button', { name: 'WebSocket' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it('ほかのページへ移ったら、先頭から見せる', async () => {
    const user = userEvent.setup()
    renderAt('/#apps')

    await user.click(screen.getByRole('link', { name: 'RaiseChat' }))

    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
  })

  it('# の後ろが壊れていても、画面を出す', () => {
    renderAt('/#%')

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })
})
