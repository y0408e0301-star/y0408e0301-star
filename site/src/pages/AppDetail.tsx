import { type CSSProperties, type ReactNode, useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { asset } from '../asset.ts'
import ArchitectureDiagram from '../components/ArchitectureDiagram.tsx'
import BrowserFrame from '../components/BrowserFrame.tsx'
import DemoVideo from '../components/DemoVideo.tsx'
import Reveal from '../components/Reveal.tsx'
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
  const [mainShot, ...otherShots] = app.screenshots

  return (
    <article className={styles.page} style={{ '--accent': app.accent } as CSSProperties}>
      <div className={styles.glow} aria-hidden="true" />
      <p className={styles.back}>
        <Link to="/#apps">← アプリの一覧</Link>
      </p>

      <header className={styles.header}>
        <p className={styles.kind}>
          <span className={styles.kindDot} aria-hidden="true" />
          {String(index + 1).padStart(2, '0')} / {app.kind}
        </p>
        <h1 className={styles.title}>{app.name}</h1>
        <p className={styles.summary}>{app.summary}</p>
        <p className={styles.status}>{app.status}</p>
        <ul className={styles.tags} aria-label="使った技術">
          {app.tags.map((tag) => (
            <li key={tag}>
              <Link to={`/?tech=${encodeURIComponent(tag)}#apps`}>{tag}</Link>
            </li>
          ))}
        </ul>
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

      {mainShot && (
        <Reveal className={styles.hero}>
          <BrowserFrame address="https://〜.cloudfront.net">
            <a href={asset(mainShot.src)} aria-label={`${mainShot.caption}（画像を大きく開く）`}>
              <img src={asset(mainShot.src)} alt={mainShot.alt} />
            </a>
          </BrowserFrame>
        </Reveal>
      )}

      {app.video && (
        <section aria-labelledby="demo-title" className={styles.section}>
          <SectionTitle id="demo-title" label="Demo">
            操作の動画
          </SectionTitle>
          <Reveal className={styles.demo}>
            <DemoVideo video={app.video} label={`${app.name}を操作している動画`} />
          </Reveal>
        </section>
      )}

      {app.acceptance && (
        <section aria-labelledby="acceptance-title" className={styles.section}>
          <SectionTitle id="acceptance-title" label="Acceptance">
            受け入れの結果（{app.acceptance.date}）
          </SectionTitle>
          <dl className={styles.stats}>
            {app.acceptance.facts.map((fact, i) => (
              <Reveal key={fact.label} delay={i * 60} className={styles.stat}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </Reveal>
            ))}
          </dl>
          {app.acceptance.note && <p className={styles.caution}>{app.acceptance.note}</p>}
        </section>
      )}

      <section aria-labelledby="arch-title" className={styles.section}>
        <SectionTitle id="arch-title" label="Architecture">
          構成と技術
        </SectionTitle>
        <p className={styles.text}>{app.architecture}</p>
        <Reveal className={styles.diagram}>
          <ArchitectureDiagram diagram={app.diagram} accent={app.accent} title={app.name} />
        </Reveal>
        <dl className={styles.stack}>
          {app.stack.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="highlights-title" className={styles.section}>
        <SectionTitle id="highlights-title" label="Highlights">
          工夫した点
        </SectionTitle>
        <div className={styles.highlights}>
          {app.highlights.map((highlight, i) => (
            <Reveal key={highlight.title} delay={(i % 2) * 80} className={styles.highlight}>
              <span className={styles.highlightNo} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{highlight.title}</h3>
              <p>{highlight.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="features-title" className={styles.section}>
        <SectionTitle id="features-title" label="Features">
          主な機能
        </SectionTitle>
        <ul className={styles.features}>
          {app.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      {otherShots.length > 0 && (
        <section aria-labelledby="shots-title" className={styles.section}>
          <SectionTitle id="shots-title" label="Screens">
            画面
          </SectionTitle>
          <ul className={styles.shots}>
            {otherShots.map((shot) => (
              <li key={shot.src} className={shot.narrow ? styles.shotNarrow : undefined}>
                <figure>
                  <BrowserFrame>
                    <a href={asset(shot.src)} aria-label={`${shot.caption}（画像を大きく開く）`}>
                      <img src={asset(shot.src)} alt={shot.alt} loading="lazy" />
                    </a>
                  </BrowserFrame>
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="docs-title" className={styles.section}>
        <SectionTitle id="docs-title" label="Documents">
          文書
        </SectionTitle>
        <p className={styles.text}>リポジトリにある文書の実物（GitHub）を開きます。</p>
        <ul className={styles.docs}>
          {app.docs.map((doc) => (
            <li key={doc.path}>
              <a href={docUrl(app, doc)}>
                <span className={styles.docLabel}>{doc.label}</span>
                <span className={styles.docPath}>{doc.path}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="ほかのアプリ" className={styles.pager}>
        {prev ? (
          <Link to={`/apps/${prev.id}`} className={styles.pagerLink}>
            <span>← 前のアプリ</span>
            {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/apps/${next.id}`} className={`${styles.pagerLink} ${styles.pagerNext}`}>
            <span>次のアプリ →</span>
            {next.name}
          </Link>
        )}
      </nav>
    </article>
  )
}

function SectionTitle({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className={styles.sectionHead}>
      <p className={styles.sectionLabel}>{label}</p>
      <h2 id={id} className={styles.heading}>
        {children}
      </h2>
    </div>
  )
}
