import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderAt } from '../test/render.tsx'

describe('アプリの詳しいページ', () => {
  it('機能・工夫した点・受け入れの結果と、リポジトリの文書へのリンクを出す', () => {
    renderAt('/apps/booklog')

    expect(screen.getByRole('heading', { level: 1, name: 'BookLog' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '工夫した点' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '受け入れの結果（2026-11-07）' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub でソースコードを見る' })).toHaveAttribute(
      'href',
      'https://github.com/y0408e0301-star/booklog',
    )
    expect(screen.getByRole('link', { name: '検収書を見る' })).toHaveAttribute(
      'href',
      'https://github.com/y0408e0301-star/booklog/blob/main/docs/test/acceptance-report.md',
    )
    expect(document.title).toBe('BookLog｜ポートフォリオ')
  })

  it('画面の画像と、操作の動画を、流れを書いた文と一緒に出す', () => {
    renderAt('/apps/raisechat')

    expect(screen.getByRole('img', { name: /スレッドのパネル/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '操作の動画' })).toBeInTheDocument()
    const video = screen.getByLabelText('RaiseChatを操作している動画')
    expect(video).toHaveAttribute('src', '/images/raisechat-demo.mp4')
    expect(video).toHaveAccessibleDescription(/相手の返事がリアルタイムに届く/)
    expect(video).toHaveProperty('muted', true)
  })

  it('動画のないアプリには、操作の動画の欄を出さない', () => {
    renderAt('/apps/events')

    expect(screen.queryByRole('heading', { name: '操作の動画' })).not.toBeInTheDocument()
  })

  it('検収書のないアプリには、受け入れの結果と検収書へのボタンを出さない', () => {
    renderAt('/apps/kadai')

    expect(screen.getByRole('heading', { level: 1, name: 'kadai' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /受け入れの結果/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: '検収書を見る' })).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'ダークモードのボード' })).toBeInTheDocument()
  })

  it('次のアプリへ移れる', async () => {
    const user = userEvent.setup()
    renderAt('/apps/raisechat')

    await user.click(screen.getByRole('link', { name: /次のアプリ/ }))

    expect(screen.getByRole('heading', { level: 1, name: 'Raise timeline' })).toBeInTheDocument()
  })

  it('ないアプリの URL では「見つかりません」を出す', () => {
    renderAt('/apps/unknown')

    expect(screen.getByRole('heading', { name: 'ページが見つかりません' })).toBeInTheDocument()
  })
})
