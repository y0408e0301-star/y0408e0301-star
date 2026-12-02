import type { ReactNode } from 'react'
import styles from './BrowserFrame.module.css'

type Props = {
  children: ReactNode
  /** アドレス欄に出す文字 */
  address?: string
  className?: string
}

/** 画面の画像をブラウザの窓のような枠に入れる（飾り） */
export default function BrowserFrame({ children, address, className = '' }: Props) {
  return (
    <div className={`${styles.frame} ${className}`}>
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        {address && <span className={styles.address}>{address}</span>}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  )
}
