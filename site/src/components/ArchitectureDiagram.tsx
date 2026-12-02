import { type CSSProperties, useEffect, useId, useRef, useState } from 'react'
import type { Diagram, DiagramEdge, DiagramNode } from '../data/apps.ts'
import styles from './ArchitectureDiagram.module.css'

type Props = {
  diagram: Diagram
  accent: string
  /** 一覧のカードに小さく出すとき。説明の一覧を出さず、操作もしない */
  compact?: boolean
  title: string
}

const NODE_W = 146
const NODE_H = 52

type Point = { x: number; y: number }

/** 2 つの箱をつなぐ線（3 次ベジェ曲線）と、ラベルを置く位置 */
function edgePath(a: DiagramNode, b: DiagramNode, edge: DiagramEdge, height: number) {
  let p1: Point
  let p2: Point
  let c1: Point
  let c2: Point
  if (edge.above) {
    p1 = { x: a.x, y: a.y - NODE_H / 2 }
    p2 = { x: b.x - NODE_W / 2, y: b.y }
    c1 = { x: a.x, y: Math.min(a.y, b.y) - 40 }
    c2 = { x: b.x - NODE_W / 2 - 120, y: b.y }
  } else if (edge.below) {
    // 間の箱を避けて、下を回す
    p1 = { x: a.x, y: a.y + NODE_H / 2 }
    p2 = { x: b.x - NODE_W / 2, y: b.y }
    c1 = { x: a.x, y: height - 6 }
    c2 = { x: b.x - NODE_W / 2 - 120, y: b.y }
  } else {
    const dx = b.x - a.x
    const dy = b.y - a.y
    if (Math.abs(dx) >= Math.abs(dy)) {
      const s = Math.sign(dx) || 1
      p1 = { x: a.x + (s * NODE_W) / 2, y: a.y }
      p2 = { x: b.x - (s * NODE_W) / 2, y: b.y }
      const mid = (p1.x + p2.x) / 2
      c1 = { x: mid, y: p1.y }
      c2 = { x: mid, y: p2.y }
    } else {
      const s = Math.sign(dy) || 1
      p1 = { x: a.x, y: a.y + (s * NODE_H) / 2 }
      p2 = { x: b.x, y: b.y - (s * NODE_H) / 2 }
      const mid = (p1.y + p2.y) / 2
      c1 = { x: p1.x, y: mid }
      c2 = { x: p2.x, y: mid }
    }
  }
  const d = `M${p1.x},${p1.y} C${c1.x},${c1.y} ${c2.x},${c2.y} ${p2.x},${p2.y}`
  // t = 0.5 の点
  const label = {
    x: (p1.x + 3 * c1.x + 3 * c2.x + p2.x) / 8,
    y: (p1.y + 3 * c1.y + 3 * c2.y + p2.y) / 8,
  }
  return { d, label }
}

const KIND_LABEL: Record<DiagramNode['kind'], string> = {
  client: '利用者',
  edge: '入口',
  compute: 'アプリ',
  data: 'データ',
  external: '外部',
}

export default function ArchitectureDiagram({ diagram, accent, compact = false, title }: Props) {
  const [active, setActive] = useState<string | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  // マウスを乗せた箱と、つながる線を光らせる（飾り。中身は aria-label と凡例で読める）
  useEffect(() => {
    const svg = svgRef.current
    if (!svg || compact) return
    const onOver = (event: PointerEvent) => {
      const node = (event.target as Element).closest('[data-node]')
      setActive(node ? node.getAttribute('data-node') : null)
    }
    const onLeave = () => setActive(null)
    svg.addEventListener('pointerover', onOver)
    svg.addEventListener('pointerleave', onLeave)
    return () => {
      svg.removeEventListener('pointerover', onOver)
      svg.removeEventListener('pointerleave', onLeave)
    }
  }, [compact])
  const uid = useId()
  const markerId = `${uid}-arrow`
  const markerActiveId = `${uid}-arrow-active`
  const byId = new Map(diagram.nodes.map((node) => [node.id, node]))
  const connected = (edge: DiagramEdge) => active !== null && (edge.from === active || edge.to === active)

  return (
    <figure className={`${styles.figure} ${compact ? styles.compact : ''}`} style={{ '--accent': accent } as CSSProperties}>
      <div className={styles.scroller}>
        <svg
          viewBox={`0 0 ${diagram.width} ${diagram.height}`}
          className={styles.svg}
          role="img"
          ref={svgRef}
          aria-label={`${title}の構成図：${diagram.nodes.map((node) => node.label + (node.sub ? `（${node.sub}）` : '')).join('、')}`}
        >
          <defs>
            <marker id={markerId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L8,4 L0,8 z" className={styles.arrow} />
            </marker>
            <marker id={markerActiveId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L8,4 L0,8 z" className={styles.arrowActive} />
            </marker>
          </defs>

          {diagram.groups.map((group) => (
            <g key={group.label}>
              <rect x={group.x} y={group.y} width={group.w} height={group.h} rx={14} className={styles.group} />
              <text x={group.x + 14} y={group.y + 22} className={styles.groupLabel}>
                {group.label}
              </text>
            </g>
          ))}

          {diagram.edges.map((edge) => {
            const from = byId.get(edge.from)
            const to = byId.get(edge.to)
            if (!from || !to) return null
            const { d, label } = edgePath(from, to, edge, diagram.height)
            const on = connected(edge)
            const dim = active !== null && !on
            return (
              <g key={`${edge.from}-${edge.to}`} className={dim ? styles.dim : undefined}>
                <path
                  d={d}
                  className={`${styles.edge} ${edge.dashed ? styles.dashed : ''} ${on ? styles.edgeActive : ''}`}
                  markerEnd={`url(#${on ? markerActiveId : markerId})`}
                />
                {/* 線の上を流れる光（通信の向き） */}
                {!edge.dashed && <path d={d} className={styles.flow} />}
                {edge.label && !compact && (
                  <text x={label.x} y={label.y - 6} className={styles.edgeLabel}>
                    {edge.label}
                  </text>
                )}
              </g>
            )
          })}

          {diagram.nodes.map((node) => {
            const on = active === node.id
            const dim = active !== null && !on && !diagram.edges.some((e) => connected(e) && (e.from === node.id || e.to === node.id))
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - NODE_W / 2}, ${node.y - NODE_H / 2})`}
                className={`${styles.node} ${styles[`kind-${node.kind}`]} ${on ? styles.nodeActive : ''} ${dim ? styles.dim : ''}`}
                data-node={node.id}
              >
                <rect width={NODE_W} height={NODE_H} rx={10} className={styles.nodeBox} />
                <circle cx={14} cy={NODE_H / 2} r={4} className={styles.nodeDot} />
                <text x={26} y={node.sub ? 22 : 31} className={styles.nodeLabel}>
                  {node.label}
                </text>
                {node.sub && (
                  <text x={26} y={39} className={styles.nodeSub}>
                    {node.sub}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      {!compact && (
        <figcaption className={styles.caption}>
          <ul className={styles.legend} aria-label="箱の種類">
            {(Object.keys(KIND_LABEL) as DiagramNode['kind'][])
              .filter((kind) => diagram.nodes.some((node) => node.kind === kind))
              .map((kind) => (
                <li key={kind}>
                  <span className={`${styles.legendDot} ${styles[`kind-${kind}`]}`} aria-hidden="true" />
                  {KIND_LABEL[kind]}
                </li>
              ))}
            <li>
              <span className={styles.legendDash} aria-hidden="true" />
              直接のやり取り・設定の読み込み
            </li>
          </ul>
          <span className={styles.hint}>箱にマウスを乗せると、つながる経路が光ります</span>
        </figcaption>
      )}
    </figure>
  )
}
