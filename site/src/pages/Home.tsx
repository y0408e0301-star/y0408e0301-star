import type { MouseEvent, ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import AppCard from '../components/AppCard.tsx'
import CountUp from '../components/CountUp.tsx'
import PipelinePanel from '../components/PipelinePanel.tsx'
import Reveal from '../components/Reveal.tsx'
import TechMatrix from '../components/TechMatrix.tsx'
import TestChart from '../components/TestChart.tsx'
import { APPS, TECH_FILTERS } from '../data/apps.ts'
import { AI_NOTE, FIGURES, FIGURES_SOURCE, GITHUB_PROFILE, MARQUEE, PROCESS, SKILLS } from '../data/profile.ts'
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
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>
            <span className={styles.pulse} aria-hidden="true" />
            Full-stack Web Developer · Java / TypeScript / AWS
          </p>
          <h1 id="hero-title" className={styles.title}>
            {/* 文節の途中で折り返さないよう、まとまりごとに区切る */}
            <span className={styles.phrase}>要件定義から</span>
            <span className={styles.phrase}>本番公開まで、</span>
            <br />
            <span className="gradient-text">
              <span className={styles.phrase}>ひとりで設計し、</span>
              <span className={styles.phrase}>テストし、</span>
              <span className={styles.phrase}>届ける。</span>
            </span>
          </h1>
          <p className={styles.lead}>
            Spring Boot・React・PostgreSQL で Web アプリを作り、AWS の環境は Terraform で作ります。どのアプリも要件定義書・設計書を先に書き、Pull
            Request ごとに CI でテストを回して、受け入れ（検収）まで進めました。
          </p>
          <div className={styles.ctas}>
            <a href="#apps" className={styles.primary} onClick={scrollTo('apps')}>
              作ったアプリを見る
            </a>
            <a href={GITHUB_PROFILE} className={styles.secondary}>
              <GitHubMark /> GitHub
            </a>
          </div>
        </div>
        <div className={styles.heroPanel}>
          <PipelinePanel />
        </div>
      </section>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[...MARQUEE, ...MARQUEE].map((name, index) => (
            <span key={`${name}-${index}`}>{name}</span>
          ))}
        </div>
      </div>

      <section className={styles.figuresSection} aria-label="数字で見る">
        <dl className={styles.figures}>
          {FIGURES.map((figure, index) => (
            <Reveal key={figure.label} delay={index * 80} className={styles.figure}>
              <dt>{figure.label}</dt>
              <dd>
                <span className={styles.figureValue}>
                  <CountUp value={figure.value} />
                </span>
                <span className={styles.figureUnit}>{figure.unit}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className={styles.note}>{FIGURES_SOURCE}</p>
      </section>

      <section id="apps" className={styles.section} aria-labelledby="apps-title">
        <SectionHead index="01" label="Projects" id="apps-title" title="作ったアプリ">
          公開環境は費用をかけないよう、受け入れの後に消してあります。各リポジトリの手順で作り直せます。
        </SectionHead>
        <fieldset className={styles.filter}>
          <legend className="visually-hidden">技術で絞り込む</legend>
          <button type="button" className={styles.chip} aria-pressed={selectedTech === null} onClick={() => select(null)}>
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
          {apps.map((app, index) => {
            const featured = selectedTech === null && index === 0
            return (
              <Reveal key={app.id} delay={(index % 3) * 80} className={featured ? styles.featuredCell : undefined}>
                <AppCard app={app} selectedTech={selectedTech} featured={featured} />
              </Reveal>
            )
          })}
        </div>
      </section>

      <section id="quality" className={styles.section} aria-labelledby="quality-title">
        <SectionHead index="02" label="Quality" id="quality-title" title="テストで品質を確かめる">
          要件 ID ごとにテストを対応づけ、Pull Request ごとに CI で回しました。受け入れでは 7 つのブラウザ環境の E2E と、AWS 上での性能テスト（k6）を行っています。
        </SectionHead>
        <Reveal>
          <TestChart apps={APPS} />
        </Reveal>
      </section>

      <section id="process" className={styles.section} aria-labelledby="process-title">
        <SectionHead index="03" label="Process" id="process-title" title="開発の進め方">
          どのアプリも同じ順番で進め、各段階の文書をリポジトリに残しています。アプリのページから実物を開けます。
        </SectionHead>
        <ol className={styles.steps}>
          {PROCESS.map((step, index) => (
            <Reveal key={step.title} as="li" delay={index * 70} className={styles.step}>
                <span className={styles.stepNo} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
                <ul className={styles.outputs} aria-label="残すもの">
                  {step.outputs.map((output) => (
                    <li key={output}>{output}</li>
                  ))}
                </ul>
            </Reveal>
          ))}
        </ol>
        <p className={styles.aiNote}>
          <span className={styles.aiBadge}>AI</span>
          {AI_NOTE}
        </p>
      </section>

      <section id="skills" className={styles.section} aria-labelledby="skills-title">
        <SectionHead index="04" label="Stack" id="skills-title" title="技術マップ">
          どのアプリで何を使ったか。技術の名前を押すと、上の一覧をその技術で絞り込みます。
        </SectionHead>
        <Reveal>
          <TechMatrix />
        </Reveal>
        <div className={styles.skills}>
          {SKILLS.map((group, index) => (
            <Reveal key={group.area} delay={index * 60} className={styles.skillCard}>
              <h3>{group.area}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <h2 id="closing-title">
          コードと文書は、すべて <span className="gradient-text">GitHub</span> で公開しています
        </h2>
        <p>要件定義書から検収書まで、実物をそのまま読めます。</p>
        <div className={styles.ctas}>
          <a href={GITHUB_PROFILE} className={styles.primary}>
            <GitHubMark /> github.com/y0408e0301-star
          </a>
          <Link to="/apps/raisechat" className={styles.secondary}>
            RaiseChat から見る
          </Link>
        </div>
      </section>
    </>
  )
}

type SectionHeadProps = {
  index: string
  label: string
  id: string
  title: string
  children: ReactNode
}

function SectionHead({ index, label, id, title, children }: SectionHeadProps) {
  return (
    <Reveal className={styles.sectionHead}>
      <p className={styles.sectionLabel}>
        <span>{index}</span> {label}
      </p>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <p className={styles.sectionLead}>{children}</p>
    </Reveal>
  )
}

/** HashRouter の # を書き換えずに、ページ内の見出しへ移る */
function scrollTo(id: string) {
  return (event: MouseEvent) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView()
  }
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}
