import { useEffect, useRef } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import styles from './App.module.css'
import { GITHUB_PROFILE } from './data/profile.ts'
import AppDetail from './pages/AppDetail.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'

export default function App() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  // URL の # の後ろは画面の切り替えに使うので（main.tsx）、ページ内の見出しへの移動は
  // 「#/#apps」の 2 つ目の # を見て行う。ページ（pathname）が変わったら先頭から見せ、絞り込みで ? だけが変わったときは動かさない
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
    // pathname は中で使わないが、ページが変わったときに動かすために依存に入れる
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [pathname, hash])

  return (
    <div className={styles.layout}>
      <button
        type="button"
        className={styles.skip}
        onClick={() => mainRef.current?.focus()}
      >
        本文へ移動
      </button>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.brand}>
            ポートフォリオ
          </Link>
          <nav aria-label="サイト内">
            <ul className={styles.nav}>
              <li>
                <Link to="/#apps">アプリ</Link>
              </li>
              <li>
                <Link to="/#process">進め方</Link>
              </li>
              <li>
                <Link to="/#skills">技術</Link>
              </li>
              <li>
                <a href={GITHUB_PROFILE}>GitHub</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main ref={mainRef} tabIndex={-1} className={styles.main}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="apps/:id" element={<AppDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className={styles.footer}>
        <p>
          このサイトのソースコード：
          <a href={`${GITHUB_PROFILE}/y0408e0301-star/tree/main/site`}>y0408e0301-star/site</a>
        </p>
      </footer>
    </div>
  )
}
