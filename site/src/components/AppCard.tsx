import { Link } from 'react-router'
import { asset } from '../asset.ts'
import type { AppEntry } from '../data/apps.ts'
import styles from './AppCard.module.css'

type Props = {
  app: AppEntry
  /** 絞り込み中の技術。カードのタグで目立たせる */
  selectedTech: string | null
}

export default function AppCard({ app, selectedTech }: Props) {
  const cover = app.screenshots[0]

  return (
    <article className={styles.card}>
      <div className={styles.cover}>
        {cover ? (
          <img src={asset(cover.src)} alt="" loading="lazy" />
        ) : (
          // 画面の画像がまだないアプリは、名前と一言を大きく出す
          <div className={styles.placeholder} aria-hidden="true">
            <span className={styles.placeholderName}>{app.name}</span>
            <span>{app.kind}</span>
          </div>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.kind}>{app.kind}</p>
        <h3 className={styles.name}>
          <Link to={`/apps/${app.id}`} className={styles.link}>
            {app.name}
          </Link>
        </h3>
        <p className={styles.summary}>{app.summary}</p>
        <ul className={styles.tags} aria-label="使った技術">
          {app.tags.map((tag) => (
            <li key={tag} className={tag === selectedTech ? styles.tagSelected : styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
        <p className={styles.status}>{app.status}</p>
      </div>
    </article>
  )
}
