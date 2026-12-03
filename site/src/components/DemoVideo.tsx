import { useId } from 'react'
import { asset } from '../asset.ts'
import type { DemoVideo as Video } from '../data/apps.ts'
import { prefersReducedMotion } from '../hooks/useInView.ts'
import BrowserFrame from './BrowserFrame.tsx'

type Props = {
  video: Video
  /** 動画の名前（読み上げに使う） */
  label: string
}

/**
 * 操作の録画（MP4）。音はない。動きを減らす設定（OS）のときは自動で再生せず、再生のボタンで見られるようにする。
 * 動画で見せる流れは、動画の下に文でも書く
 */
export default function DemoVideo({ video, label }: Props) {
  const id = useId()
  const autoPlay = !prefersReducedMotion()
  return (
    <figure>
      <BrowserFrame address="https://〜.cloudfront.net">
        <video
          src={asset(video.src)}
          aria-label={label}
          aria-describedby={id}
          controls
          muted
          loop
          playsInline
          autoPlay={autoPlay}
          preload={autoPlay ? 'auto' : 'metadata'}
        />
      </BrowserFrame>
      <figcaption id={id}>
        {video.description}（約 {video.seconds} 秒・音なし）
      </figcaption>
    </figure>
  )
}
