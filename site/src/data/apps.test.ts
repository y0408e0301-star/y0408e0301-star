import { describe, expect, it } from 'vitest'
import { APPS, TECH_FILTERS } from './apps.ts'

// public/images にあるファイル（キーは '../../public/images/xxx.png'）
const images = Object.keys(import.meta.glob('../../public/images/*', { query: '?url', eager: true }))

describe('アプリのデータ', () => {
  it('id が重ならない', () => {
    const ids = APPS.map((app) => app.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('タグはすべて絞り込みの一覧にある', () => {
    for (const app of APPS) {
      for (const tag of app.tags) {
        expect(TECH_FILTERS, `${app.name} の ${tag}`).toContain(tag)
      }
    }
  })

  it('絞り込みの技術は、どれもいずれかのアプリで使っている', () => {
    for (const tech of TECH_FILTERS) {
      expect(APPS.some((app) => app.tags.includes(tech)), tech).toBe(true)
    }
  })

  it('画面の画像はすべて public/images にある', () => {
    for (const app of APPS) {
      for (const shot of app.screenshots) {
        expect(images, `${app.name} の ${shot.src}`).toContain(`../../public/${shot.src}`)
        expect(shot.alt).not.toBe('')
      }
    }
  })
})
