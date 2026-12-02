import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { APPS, findApp } from '../data/apps.ts'
import ArchitectureDiagram from './ArchitectureDiagram.tsx'
import TechMatrix from './TechMatrix.tsx'
import TestChart from './TestChart.tsx'

describe('テストの件数のグラフ', () => {
  it('表でも、アプリごとの件数と合計を読める', () => {
    render(<TestChart apps={APPS} />)

    const row = screen.getByRole('row', { name: /RaiseChat/ })
    expect(within(row).getAllByRole('cell').map((cell) => cell.textContent)).toEqual(['566', '355', '113', '1,034'])
    // 検収書のない kadai・events は出さない
    expect(screen.queryByRole('row', { name: /kadai/ })).not.toBeInTheDocument()
  })
})

describe('技術マップ', () => {
  it('技術を押すと、その技術で絞り込んだ一覧へ移る', () => {
    render(
      <MemoryRouter>
        <TechMatrix />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'WebSocket' })).toHaveAttribute('href', '/?tech=WebSocket#apps')
    const row = screen.getByRole('row', { name: /WebSocket/ })
    expect(within(row).getAllByText('使った')).toHaveLength(1)
  })
})

describe('構成図', () => {
  it('箱の名前を代わりの文で読める', () => {
    const app = findApp('booklog')!
    render(<ArchitectureDiagram diagram={app.diagram} accent={app.accent} title={app.name} />)

    expect(screen.getByRole('img', { name: /BookLogの構成図：.*CloudFront.*Google Books（外部 API）/ })).toBeInTheDocument()
  })

  it('線は、どれもある箱どうしをつなぐ', () => {
    for (const app of APPS) {
      const ids = new Set(app.diagram.nodes.map((node) => node.id))
      for (const edge of app.diagram.edges) {
        expect(ids.has(edge.from) && ids.has(edge.to), `${app.name} の ${edge.from} → ${edge.to}`).toBe(true)
      }
    }
  })
})
