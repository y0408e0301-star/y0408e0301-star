import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { asset } from '../asset.ts'
import { APPS, docUrl, findApp } from '../data/apps.ts'
import styles from './AppDetail.module.css'
import NotFound from './NotFound.tsx'

export default function AppDetail() {
  const { id } = useParams()
  const app = findApp(id)

  useEffect(() => {
    document.title = app ? `${app.name}｜ポートフォリオ` : 'ポートフォリオ'
    return () => {
      document.title = 'ポートフォリオ'
    }
  }, [app])

  if (!app) {
    return <NotFound />
  }

  const index = APPS.indexOf(app)
  const prev = APPS[index - 1]
  const next = APPS[index + 1]
  const acceptanceDoc = app.docs.find((doc) => doc.label === '検収書')

  return (
    <article className={styles.page}>
      <p className={styles.back}>
        <Link to="/#apps">← アプリの一覧</Link>
      </p>

      <header className={styles.header}>
        <p className={styles.kind}>{app.kind}</p>
        <h1 className={styles.title}>{app.name}</h1>
        <p className={styles.summary}>{app.summary}</p>
        <p className={styles.status}>{app.status}</p>
        <ul className={styles.actions}>
          <li>
            <a className={styles.primary} href={app.repo}>
              GitHub でソースコードを見る
            </a>
          </li>
          {acceptanceDoc && (
            <li>
              <a className={styles.secondary} href={docUrl(app, acceptanceDoc)}>
                検収書を見る
              </a>
            </li>
          )}
        </ul>
      </header>

      {app.screenshots.length > 0 && (
        <section aria-labelledby="shots-title" className={styles.section}>
          <h2 id="shots-title" className={styles.visuallyHidden}>
            画面
          </h2>
          <ul className={styles.shots}>
            {app.screenshots.map((shot) => (
              <li key={shot.src} className={shot.narrow ? styles.shotNarrow : styles.shot}>
                <figure>
                  <a href={asset(shot.src)} aria-label={`${shot.caption}（画像を大きく開く）`}>
                    <img src={asset(shot.src)} alt={shot.alt} loading="lazy" />
                  </a>
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className={styles.columns}>
        <section aria-labelledby="features-title" className={styles.section}>
          <h2 id="features-title" className={styles.heading}>
            主な機能
          </h2>
          <ul className={styles.list}>
            {app.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="arch-title" className={styles.section}>
          <h2 id="arch-title" className={styles.heading}>
            構成と技術
          </h2>
          <p className={styles.text}>{app.architecture}</p>
          <dl className={styles.facts}>
            {app.stack.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section aria-labelledby="highlights-title" className={styles.section}>
        <h2 id="highlights-title" className={styles.heading}>
          工夫した点
        </h2>
        <div className={styles.highlights}>
          {app.highlights.map((highlight) => (
            <div key={highlight.title} className={styles.highlight}>
              <h3>{highlight.title}</h3>
              <p>{highlight.body}</p>
            </div>
          ))}
        </div>
      </section>

      {app.acceptance && (
        <section aria-labelledby="acceptance-title" className={styles.section}>
          <h2 id="acceptance-title" className={styles.heading}>
            受け入れの結果（{app.acceptance.date}）
          </h2>
          <dl className={styles.facts}>
            {app.acceptance.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          {app.acceptance.note && <p className={styles.caution}>{app.acceptance.note}</p>}
        </section>
      )}

      <section aria-labelledby="docs-title" className={styles.section}>
        <h2 id="docs-title" className={styles.heading}>
          文書
        </h2>
        <p className={styles.text}>リポジトリにある文書の実物（GitHub）を開きます。</p>
        <ul className={styles.docs}>
          {app.docs.map((doc) => (
            <li key={doc.path}>
              <a href={docUrl(app, doc)}>{doc.label}</a>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="ほかのアプリ" className={styles.pager}>
        {prev ? (
          <Link to={`/apps/${prev.id}`} className={styles.pagerLink}>
            <span>前のアプリ</span>
            {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/apps/${next.id}`} className={`${styles.pagerLink} ${styles.pagerNext}`}>
            <span>次のアプリ</span>
            {next.name}
          </Link>
        )}
      </nav>
    </article>
  )
}
