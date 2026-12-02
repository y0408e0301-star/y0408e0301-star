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

  const lastPathname = useRef<string | null>(null)

  // URL の # の後ろは画面の切り替えに使うので（main.tsx）、ページ内の見出しへの移動は
  // 「#/#apps」の 2 つ目の # を見て行う。
  // - 見出しの指定があれば、そこへ移る
  // - ページ（pathname）が変わったときだけ先頭から見せる
  // - 絞り込みで ? だけが変わり、見出しの指定が消えたときは動かさない
  useEffect(() => {
    const pageChanged = lastPathname.current !== pathname
    lastPathname.current = pathname
    const target = hash ? document.getElementById(decodeHash(hash)) : null
    if (target) {
      target.scrollIntoView()
    } else if (pageChanged) {
      window.scrollTo(0, 0)
    }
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
          <Link to="/" className={styles.brand} aria-label="ポートフォリオのトップ">
            <span className={styles.logo} aria-hidden="true">
              {'</>'}
            </span>
            <span className={styles.brandText}>portfolio</span>
          </Link>
          <nav aria-label="サイト内">
            <ul className={styles.nav}>
              <li>
                <Link to="/#apps">アプリ</Link>
              </li>
              <li>
                <Link to="/#quality">品質</Link>
              </li>
              <li>
                <Link to="/#process">進め方</Link>
              </li>
              <li>
                <Link to="/#skills">技術</Link>
              </li>
              <li>
                <a href={GITHUB_PROFILE} className={styles.navGithub}>
                  GitHub
                </a>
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
        <p className={styles.footerInner}>
          <span>Built with React 19 · TypeScript · Vite · GitHub Pages</span>
          <a href={`${GITHUB_PROFILE}/y0408e0301-star/tree/main/site`}>このサイトのソースコード</a>
        </p>
      </footer>
    </div>
  )
}

/** 「#apps」から「apps」を取り出す。壊れた文字列（#% など）なら空にして、画面を落とさない */
function decodeHash(hash: string): string {
  try {
    return decodeURIComponent(hash.slice(1))
  } catch {
    return ''
  }
}
