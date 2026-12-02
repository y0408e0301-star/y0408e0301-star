import type { ReactNode, RefObject } from 'react'
import { useInView } from '../hooks/useInView.ts'

type Props = {
  children: ReactNode
  className?: string
  /** 出すのを遅らせる時間（ミリ秒）。並んだカードを順に出すときに使う */
  delay?: number
  /** 出す要素（リストの中では li にする） */
  as?: 'div' | 'li'
}

/** 画面に入ったらふわっと出す囲み（index.css の .reveal） */
export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: Props) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref as RefObject<HTMLDivElement & HTMLLIElement>}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
