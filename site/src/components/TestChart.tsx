import { useState } from 'react'
import type { AppEntry, TestCounts } from '../data/apps.ts'
import { useInView } from '../hooks/useInView.ts'
import styles from './TestChart.module.css'

type Props = {
  apps: AppEntry[]
}

// 色は dataviz の既定の配色のダーク用の 1〜3 番（3 つなら全組み合わせで色覚の差を確かめ済み）
const SERIES: { key: keyof TestCounts; label: string; color: string }[] = [
  { key: 'api', label: 'API のテスト', color: '#3987e5' },
  { key: 'ui', label: '画面のテスト', color: '#d95926' },
  { key: 'e2e', label: 'E2E テスト', color: '#199e70' },
]

const TICKS = [0, 250, 500, 750, 1000, 1250]
const MAX = 1250

type Hover = { app: string; series: string; value: number; left: number; top: number }

/** 受け入れのときの自動テストの件数を、アプリごとの積み上げの横棒で出す */
export default function TestChart({ apps }: Props) {
  const rows = apps.filter((app): app is AppEntry & { tests: TestCounts } => app.tests !== undefined)
  const [hover, setHover] = useState<Hover | null>(null)
  const [ref, inView] = useInView<HTMLDivElement>()

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.head}>
        <span className={styles.title}>受け入れのときの自動テストの件数</span>
        <ul className={styles.legend}>
          {SERIES.map((series) => (
            <li key={series.key}>
              <span className={styles.swatch} style={{ background: series.color }} aria-hidden="true" />
              {series.label}
            </li>
          ))}
        </ul>
      </figcaption>

      <div ref={ref} className={`${styles.plot} ${inView ? styles.grown : ''}`} onMouseLeave={() => setHover(null)}>
        <div className={styles.grid} aria-hidden="true">
          {TICKS.map((tick) => (
            <span key={tick} style={{ left: `${(tick / MAX) * 100}%` }}>
              <i>{tick.toLocaleString('ja-JP')}</i>
            </span>
          ))}
        </div>
        {rows.map((app) => {
          const total = SERIES.reduce((sum, series) => sum + app.tests[series.key], 0)
          return (
            <div key={app.id} className={styles.row}>
              <span className={styles.rowLabel}>{app.name}</span>
              <div className={styles.track}>
                <div className={styles.bar} style={{ width: `${(total / MAX) * 100}%` }}>
                  {SERIES.map((series) => {
                    const value = app.tests[series.key]
                    return (
                      <span
                        key={series.key}
                        className={styles.segment}
                        style={{ flexGrow: value, background: series.color }}
                        aria-hidden="true"
                        onMouseMove={(event) => {
                          const box = event.currentTarget.closest(`.${styles.plot}`)?.getBoundingClientRect()
                          if (!box) return
                          setHover({
                            app: app.name,
                            series: series.label,
                            value,
                            left: event.clientX - box.left,
                            top: event.clientY - box.top,
                          })
                        }}
                      />
                    )
                  })}
                </div>
                <span className={styles.total}>{total.toLocaleString('ja-JP')}</span>
              </div>
            </div>
          )
        })}
        {hover && (
          <div className={styles.tooltip} style={{ left: hover.left, top: hover.top }} role="presentation">
            <strong>{hover.app}</strong>
            <span>
              {hover.series}：{hover.value.toLocaleString('ja-JP')} 件
            </span>
          </div>
        )}
      </div>

      <details className={styles.table}>
        <summary>表で見る</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">アプリ</th>
              {SERIES.map((series) => (
                <th key={series.key} scope="col">
                  {series.label}
                </th>
              ))}
              <th scope="col">合計</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((app) => (
              <tr key={app.id}>
                <th scope="row">{app.name}</th>
                {SERIES.map((series) => (
                  <td key={series.key}>{app.tests[series.key].toLocaleString('ja-JP')}</td>
                ))}
                <td>{SERIES.reduce((sum, series) => sum + app.tests[series.key], 0).toLocaleString('ja-JP')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
