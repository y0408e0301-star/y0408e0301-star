import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { APPS } from '../data/apps.ts'
import { renderAt } from '../test/render.tsx'

function appNames() {
  const list = screen.getByRole('region', { name: '作ったアプリ' })
  return within(list)
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent)
}

describe('トップページ', () => {
  it('すべてのアプリを一覧に出し、詳しいページへのリンクがある', () => {
    renderAt('/')

    expect(appNames()).toEqual(APPS.map((app) => app.name))
    expect(screen.getByRole('link', { name: 'RaiseChat' })).toHaveAttribute('href', '/apps/raisechat')
    expect(screen.getByRole('status')).toHaveTextContent('5 つのアプリ')
  })

  it('技術を押すと、その技術を使ったアプリだけにする。もう一度押すと戻す', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(screen.getByRole('button', { name: 'WebSocket' }))

    expect(appNames()).toEqual(['RaiseChat'])
    expect(screen.getByRole('button', { name: 'WebSocket' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('WebSocket を使ったアプリ：1 つ')

    await user.click(screen.getByRole('button', { name: 'WebSocket' }))

    expect(appNames()).toHaveLength(APPS.length)
    expect(screen.getByRole('button', { name: 'すべて' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('URL の tech で絞り込んだ状態で開ける', () => {
    renderAt('/?tech=Next.js')

    expect(appNames()).toEqual(['events'])
  })

  it('一覧にない技術が URL に入っていたら、絞り込まない', () => {
    renderAt('/?tech=COBOL')

    expect(appNames()).toHaveLength(APPS.length)
  })
})
