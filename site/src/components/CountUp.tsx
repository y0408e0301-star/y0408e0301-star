import { useEffect, useState } from 'react'
import { prefersReducedMotion, useInView } from '../hooks/useInView.ts'

type Props = {
  value: number
  /** 数え上げにかける時間（ミリ秒） */
  duration?: number
}

const format = new Intl.NumberFormat('ja-JP')

/** 画面に入ったら 0 から value まで数え上げる。読み上げには最終の値だけを渡す */
export default function CountUp({ value, duration = 1400 }: Props) {
  const [ref, inView] = useInView<HTMLSpanElement>()
  const [reduced] = useState(prefersReducedMotion)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      // 終わりに向けてゆっくりにする（ease-out）
      setShown(Math.round(value * (1 - (1 - t) ** 4)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduced, value, duration])

  return (
    <span ref={ref}>
      <span aria-hidden="true">{format.format(reduced ? value : shown)}</span>
      <span className="visually-hidden">{format.format(value)}</span>
    </span>
  )
}
