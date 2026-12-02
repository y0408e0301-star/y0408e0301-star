import { type CSSProperties, useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { asset } from '../asset.ts'
import type { AppEntry } from '../data/apps.ts'
import styles from './AppCard.module.css'
import ArchitectureDiagram from './ArchitectureDiagram.tsx'
import BrowserFrame from './BrowserFrame.tsx'

type Props = {
  app: AppEntry
  /** 絞り込み中の技術。カードのタグで目立たせる */
  selectedTech: string | null
  /** 横に 2 つ分の大きさで出す */
  featured?: boolean
}

export default function AppCard({ app, selectedTech, featured = false }: Props) {
  const cover = app.screenshots[0]
  // 大きいカードと、画面の画像がまだないアプリは構成図を出す
  const showDiagram = featured || !cover
  const cardRef = useRef<HTMLElement>(null)

  // マウスの位置をカードの CSS 変数に入れ、光の中心にする（飾りなので、操作のイベントとしては扱わない）
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const onMove = (event: PointerEvent) => {
      const box = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - box.left}px`)
      card.style.setProperty('--my', `${event.clientY - box.top}px`)
    }
    card.addEventListener('pointermove', onMove)
    return () => card.removeEventListener('pointermove', onMove)
  }, [])

  const total = app.tests ? app.tests.api + app.tests.ui + app.tests.e2e : null

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${featured ? styles.featured : ''}`}
      style={{ '--accent': app.accent } as CSSProperties}
    >
      <div className={styles.visual}>
        {showDiagram ? (
          <div className={styles.diagram} aria-hidden="true">
            <ArchitectureDiagram diagram={app.diagram} accent={app.accent} title={app.name} compact />
          </div>
        ) : (
          <BrowserFrame address="https://〜.cloudfront.net" className={styles.shot}>
            <img src={asset(cover.src)} alt="" loading="lazy" />
          </BrowserFrame>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.kind}>
          <span className={styles.kindDot} aria-hidden="true" />
          {app.kind}
        </p>
        <h3 className={styles.name}>
          <Link to={`/apps/${app.id}`} className={styles.link}>
            {app.name}
          </Link>
        </h3>
        <p className={styles.summary}>{app.summary}</p>
        {app.tests && total !== null && (
          <p className={styles.metrics}>
            <span>
              <strong>{total.toLocaleString('ja-JP')}</strong> tests
            </span>
            <span>
              <strong>{app.tests.e2e}</strong> E2E
            </span>
            <span className={styles.passed}>accepted {app.acceptance?.date}</span>
          </p>
        )}
        <ul className={styles.tags} aria-label="使った技術">
          {app.tags.map((tag) => (
            <li key={tag} className={tag === selectedTech ? styles.tagSelected : styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
        <p className={styles.more} aria-hidden="true">
          詳しく見る <span className={styles.arrow}>→</span>
        </p>
      </div>
    </article>
  )
}
