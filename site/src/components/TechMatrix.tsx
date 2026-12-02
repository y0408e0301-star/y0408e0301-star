import { Link } from 'react-router'
import { APPS, TECH_FILTERS } from '../data/apps.ts'
import styles from './TechMatrix.module.css'

/** 技術 × アプリの表。技術の名前を押すと、その技術でアプリの一覧を絞り込む */
export default function TechMatrix() {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <caption className="visually-hidden">技術ごとの、使ったアプリ</caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="visually-hidden">技術</span>
            </th>
            {APPS.map((app) => (
              <th key={app.id} scope="col" className={styles.appHead}>
                <span className={styles.appDot} style={{ background: app.accent }} aria-hidden="true" />
                {app.name}
              </th>
            ))}
            <th scope="col" className={styles.countHead}>
              数
            </th>
          </tr>
        </thead>
        <tbody>
          {TECH_FILTERS.map((tech) => {
            const count = APPS.filter((app) => app.tags.includes(tech)).length
            return (
              <tr key={tech}>
                <th scope="row">
                  <Link to={`/?tech=${encodeURIComponent(tech)}#apps`} className={styles.techLink}>
                    {tech}
                  </Link>
                </th>
                {APPS.map((app) => {
                  const used = app.tags.includes(tech)
                  return (
                    <td key={app.id}>
                      {used ? (
                        <span className={styles.on} style={{ background: app.accent, boxShadow: `0 0 12px ${app.accent}` }}>
                          <span className="visually-hidden">使った</span>
                        </span>
                      ) : (
                        <span className={styles.off} aria-hidden="true" />
                      )}
                    </td>
                  )
                })}
                <td className={styles.count}>
                  <span className={styles.countBar} style={{ width: `${(count / APPS.length) * 100}%` }} aria-hidden="true" />
                  <span className={styles.countValue}>{count}</span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
