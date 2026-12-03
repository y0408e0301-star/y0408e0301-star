import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { APPS, findApp } from '../data/apps.ts'
import ArchitectureDiagram from './ArchitectureDiagram.tsx'
import DemoVideo from './DemoVideo.tsx'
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

// OS の「動きを減らす」設定を決める（jsdom には matchMedia がないので、差し替える）
const setReducedMotion = (reduce: boolean) => vi.stubGlobal('matchMedia', () => ({ matches: reduce }))

describe('操作の動画', () => {
  const video = { src: 'images/demo.mp4', description: '本を探してレビューを書く。', seconds: 25 }

  afterEach(() => vi.unstubAllGlobals())

  it('ふだんは音なしで自動で再生する', () => {
    setReducedMotion(false)
    render(<DemoVideo video={video} label="動画" />)

    const element = screen.getByLabelText<HTMLVideoElement>('動画')
    expect(element.autoplay).toBe(true)
    expect(element.muted).toBe(true)
    expect(element).toHaveAccessibleDescription('本を探してレビューを書く。（約 25 秒・音なし）')
  })

  it('動きを減らす設定（OS）では自動で再生しない', () => {
    setReducedMotion(true)
    render(<DemoVideo video={video} label="動画" />)

    const element = screen.getByLabelText<HTMLVideoElement>('動画')
    expect(element.autoplay).toBe(false)
    expect(element).toHaveAttribute('controls')
  })
})
