import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../hooks/useInView.ts'
import styles from './PipelinePanel.module.css'

type Job = {
  name: string
  detail: string
}

// RaiseChat の GitHub Actions（ci.yml・claude-code-review.yml・cd.yml）のジョブと、受け入れのときの件数（検収書）
const JOBS: Job[] = [
  { name: 'frontend', detail: 'oxlint · vitest 355 · tsc · vite build' },
  { name: 'backend', detail: 'mvnw verify · JUnit 566 · SpotBugs' },
  { name: 'e2e', detail: 'Playwright 113 · 7 browsers' },
  { name: 'review', detail: 'Claude Code が差分をレビュー' },
  { name: 'deploy', detail: 'OIDC → ECR → ECS Fargate' },
]

const STEP_MS = 900
const HOLD_MS = 2600

/**
 * Pull Request のチェックが順に通っていく様子のパネル（飾り）。
 * 動きを減らす設定では、すべて通った状態だけを出す
 */
export default function PipelinePanel() {
  const [done, setDone] = useState(() => (prefersReducedMotion() ? JOBS.length : 0))

  useEffect(() => {
    if (prefersReducedMotion()) return
    const wait = done < JOBS.length ? STEP_MS : HOLD_MS
    const timer = window.setTimeout(() => setDone((n) => (n < JOBS.length ? n + 1 : 0)), wait)
    return () => window.clearTimeout(timer)
  }, [done])

  const allDone = done === JOBS.length

  return (
    <figure className={styles.panel} aria-label="RaiseChat の Pull Request のチェックの流れ（イメージ）">
      <div className={styles.titleBar} aria-hidden="true">
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.path}>raisechat / pull / 77 / checks</span>
      </div>
      <div className={styles.body}>
        <p className={styles.pr}>
          <span className={styles.prBadge}>PR #77</span>
          メッセージ検索の索引を pg_bigm に替える
        </p>
        <ol className={styles.jobs}>
          {JOBS.map((job, index) => {
            const state = index < done ? 'done' : index === done ? 'running' : 'queued'
            return (
              <li key={job.name} className={`${styles.job} ${styles[state]}`}>
                <span className={styles.icon} aria-hidden="true" />
                <span className={styles.jobName}>{job.name}</span>
                <span className={styles.jobDetail}>{job.detail}</span>
              </li>
            )
          })}
        </ol>
        <p className={`${styles.summary} ${allDone ? styles.summaryDone : ''}`} aria-hidden="true">
          {allDone ? '✓ All checks have passed — squash and merge' : `Running ${Math.min(done + 1, JOBS.length)} / ${JOBS.length} checks…`}
        </p>
      </div>
      <figcaption className={styles.caption}>RaiseChat の CI/CD のジョブと受け入れ時の件数をもとにしたイメージ</figcaption>
    </figure>
  )
}
