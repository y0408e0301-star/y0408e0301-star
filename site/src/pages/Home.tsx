import { useSearchParams } from 'react-router'
import AppCard from '../components/AppCard.tsx'
import { APPS, TECH_FILTERS } from '../data/apps.ts'
import { AI_NOTE, FIGURES, FIGURES_SOURCE, PROCESS, SKILLS } from '../data/profile.ts'
import styles from './Home.module.css'

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tech = searchParams.get('tech')
  // 一覧にない技術が URL に入っていたら、絞り込まない
  const selectedTech = tech && (TECH_FILTERS as readonly string[]).includes(tech) ? tech : null
  const apps = selectedTech ? APPS.filter((app) => app.tags.includes(selectedTech)) : APPS

  function select(next: string | null) {
    // 絞り込みは履歴に積まない（戻るでページの前に戻れるようにする）
    setSearchParams(next ? { tech: next } : {}, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <p className={styles.eyebrow}>Web アプリ開発のポートフォリオ</p>
        <h1 id="hero-title" className={styles.title}>
          要件定義から AWS への公開・受け入れまで、
          <br className={styles.wideBreak} />
          文書とテストを積み上げて作る
        </h1>
        <p className={styles.lead}>
          主に <strong>Java（Spring Boot）＋ TypeScript（React）＋ PostgreSQL</strong> で Web アプリを作り、AWS の環境は{' '}
          <strong>Terraform</strong> で作ります。どのアプリも、要件定義書・設計書・開発計画書を先に書き、Issue → Pull
          Request → CI の流れで開発しました。
        </p>
        <dl className={styles.figures}>
          {FIGURES.map((figure) => (
            <div key={figure.label} className={styles.figure}>
              <dt>{figure.label}</dt>
              <dd>
                <span className={styles.figureValue}>{figure.value}</span>
                <span className={styles.figureUnit}>{figure.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className={styles.note}>{FIGURES_SOURCE}</p>
      </section>

      <section id="apps" className={styles.section} aria-labelledby="apps-title">
        <h2 id="apps-title" className={styles.sectionTitle}>
          作ったアプリ
        </h2>
        <p className={styles.sectionLead}>
          公開環境は費用をかけないよう受け入れの後に消してあります。各リポジトリの手順で作り直せます。
        </p>
        <fieldset className={styles.filter}>
          <legend className={styles.visuallyHidden}>技術で絞り込む</legend>
          <button
            type="button"
            className={styles.chip}
            aria-pressed={selectedTech === null}
            onClick={() => select(null)}
          >
            すべて
          </button>
          {TECH_FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              className={styles.chip}
              aria-pressed={selectedTech === name}
              onClick={() => select(selectedTech === name ? null : name)}
            >
              {name}
            </button>
          ))}
        </fieldset>
        <output className={styles.count}>
          {selectedTech ? `${selectedTech} を使ったアプリ：${apps.length} つ` : `${apps.length} つのアプリ`}
        </output>
        <div className={styles.grid}>
          {apps.map((app) => (
            <AppCard key={app.id} app={app} selectedTech={selectedTech} />
          ))}
        </div>
      </section>

      <section id="process" className={styles.section} aria-labelledby="process-title">
        <h2 id="process-title" className={styles.sectionTitle}>
          開発の進め方
        </h2>
        <p className={styles.sectionLead}>
          どのアプリも同じ順番で進めました。各段階で残した文書は、アプリのページからリポジトリの実物を開けます。
        </p>
        <ol className={styles.steps}>
          {PROCESS.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepNo} aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
                <p className={styles.outputs}>
                  <span className={styles.visuallyHidden}>残すもの：</span>
                  {step.outputs.join('・')}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.aiNote}>{AI_NOTE}</p>
      </section>

      <section id="skills" className={styles.section} aria-labelledby="skills-title">
        <h2 id="skills-title" className={styles.sectionTitle}>
          よく使う技術
        </h2>
        <dl className={styles.skills}>
          {SKILLS.map((group) => (
            <div key={group.area} className={styles.skillRow}>
              <dt>{group.area}</dt>
              <dd>{group.items.join('・')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
