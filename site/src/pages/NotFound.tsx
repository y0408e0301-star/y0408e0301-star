import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section style={{ paddingTop: 56 }}>
      <h1>ページが見つかりません</h1>
      <p>
        URL が違うか、ページがなくなりました。<Link to="/">トップに戻る</Link>
      </p>
    </section>
  )
}
