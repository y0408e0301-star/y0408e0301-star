// サイトに載せるアプリの情報。文言は各リポジトリの README・文書（検収書など）に書いてあることだけを使う。
// アプリを追加・変更したら、リポジトリのルートの README.md（プロフィール）の一覧も直す。

export type Screenshot = {
  /** public/images からのパス */
  src: string
  alt: string
  caption: string
  /** スマートフォンの画面など、縦長で幅を狭く出すもの */
  narrow?: boolean
}

/** 操作の録画（MP4）。アプリのページで出す */
export type DemoVideo = {
  /** public/images からのパス */
  src: string
  /** 動画で見せる操作の流れ。動画を見られない人にも伝わるように、文で書く */
  description: string
  /** 長さ（秒）の目安 */
  seconds: number
}

export type Highlight = {
  title: string
  body: string
}

export type DocLink = {
  label: string
  /** リポジトリの main からのパス */
  path: string
}

export type Fact = {
  label: string
  value: string
}

/** 構成図の箱。x・y は箱の中心（Diagram の width・height の座標） */
export type DiagramNode = {
  id: string
  label: string
  sub?: string
  x: number
  y: number
  kind: 'client' | 'edge' | 'compute' | 'data' | 'external'
}

export type DiagramEdge = {
  from: string
  to: string
  label?: string
  /** 点線（秘密の値の読み込み・ブラウザと S3 の直接のやり取りなど） */
  dashed?: boolean
  /** 下を回して描く（間の箱を避ける） */
  below?: boolean
  /** 上を回して描く（間の箱を避ける） */
  above?: boolean
}

/** AWS・EC2 などの囲み */
export type DiagramGroup = {
  label: string
  x: number
  y: number
  w: number
  h: number
}

export type Diagram = {
  width: number
  height: number
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  groups: DiagramGroup[]
}

export type TestCounts = {
  api: number
  ui: number
  e2e: number
}

export type AppEntry = {
  id: string
  /** カードの光などの飾りに使う色 */
  accent: string
  name: string
  /** 「Slack 風のチャット」のような一言 */
  kind: string
  summary: string
  repo: string
  /** 最後の到達点（受け入れの日など） */
  status: string
  /** 一覧の絞り込みに使う技術（TECH_FILTERS のどれか） */
  tags: string[]
  features: string[]
  highlights: Highlight[]
  architecture: string
  stack: Fact[]
  /** 公開環境の構成図（各リポジトリのインフラ設計書・公開環境の図を簡単にしたもの） */
  diagram: Diagram
  /** 受け入れのときの自動テストの件数（検収書） */
  tests?: TestCounts
  acceptance?: {
    date: string
    facts: Fact[]
    note?: string
  }
  docs: DocLink[]
  screenshots: Screenshot[]
  video?: DemoVideo
}

/** 一覧の絞り込みに出す技術。並びはこの順 */
export const TECH_FILTERS = [
  'Spring Boot',
  'React',
  'Next.js',
  'PostgreSQL',
  'MySQL',
  'WebSocket',
  'Amazon S3',
  'ECS Fargate',
  'EC2',
  'Terraform',
  'Playwright',
  'k6',
  'GitHub Actions',
] as const

const GITHUB = 'https://github.com/y0408e0301-star'

/** 要件定義〜受け入れまでそろえた 3 つのアプリに共通の文書 */
const FULL_DOCS: DocLink[] = [
  { label: '要件定義書', path: 'docs/requirements/requirements.md' },
  { label: '機能定義書', path: 'docs/functions/function-definition.md' },
  { label: '基本設計書', path: 'docs/design/basic-design.md' },
  { label: 'インフラ設計書', path: 'docs/design/infra-design.md' },
  { label: '技術スタック定義書', path: 'docs/tech-stack.md' },
  { label: '開発計画書', path: 'docs/development-plan.md' },
  { label: 'テスト仕様書', path: 'docs/test/test-specification.md' },
  { label: '要件 ID とテストの対応表', path: 'docs/test/requirement-coverage.md' },
  { label: '性能テスト報告書', path: 'docs/test/performance-test-report.md' },
  { label: '検収書', path: 'docs/test/acceptance-report.md' },
  { label: '操作マニュアル', path: 'docs/manual/operation-manual.md' },
]

export const APPS: AppEntry[] = [
  {
    id: 'raisechat',
    accent: '#8b7cf6',
    name: 'RaiseChat',
    kind: 'Slack 風のチャット',
    summary:
      'ワークスペースの中のチャンネルとダイレクトメッセージで、テキスト・画像・動画をリアルタイムにやり取りするチャットアプリです。',
    repo: `${GITHUB}/raisechat`,
    status: '2026-11-19 受け入れ完了・main へのマージで AWS に自動反映（CD）',
    tags: [
      'Spring Boot',
      'React',
      'PostgreSQL',
      'WebSocket',
      'Amazon S3',
      'ECS Fargate',
      'Terraform',
      'Playwright',
      'k6',
      'GitHub Actions',
    ],
    features: [
      'ワークスペースの作成と、招待リンク（期限 7 日・取り消し可）での参加',
      '公開・プライベートのチャンネルと、ダイレクトメッセージ',
      'メッセージの送信・編集・削除（Markdown）、スレッド、絵文字リアクション、メンション',
      '画像（縮小した画像を作る）・動画の添付',
      '未読とメンションの件数、ブラウザの通知（WebSocket でリアルタイムに届く）',
      'メッセージの検索（1 文字から。日本語にも索引が効く）',
      'パソコンとスマートフォンの画面',
    ],
    highlights: [
      {
        title: 'WebSocket（STOMP）でリアルタイムに届ける',
        body: 'メッセージ・リアクション・未読の件数を WebSocket で配信します。切れたときはつなぎ直して件数を API で取り直し、届かなかった通知はまとめて出さないようにしました。違う環境のブラウザどうしのやり取りも E2E で確かめています。',
      },
      {
        title: '100MB の動画を API に通さない',
        body: '添付の S3 バケットは非公開にし、API が発行した署名付き URL で、ブラウザが S3 と直接アップロード・表示をやり取りします。API・ALB・CloudFront を通さないので、負荷と通信の費用を抑えられます。',
      },
      {
        title: '性能の目標を超えた所を記録して直す',
        body: '受け入れで、見つからない 2 文字の言葉の検索が 50 人の負荷で目標の 2 秒を超えたので Issue（#75）に記録しました。索引を pg_trgm から pg_bigm に替えて 1 文字から索引が効くようにし、使われることを API のテストで実行計画（EXPLAIN）を見て確かめています。',
      },
      {
        title: 'main へのマージで AWS に自動反映（CD）',
        body: 'GitHub Actions から AWS には OIDC で入り、長く使える鍵を置きません。AWS のリソースはすべて Terraform で作り、CD 用のロールと状態ファイルのバケットは公開環境を消しても残る別の土台にしました。',
      },
    ],
    architecture:
      'CloudFront から画面（S3）と API（ALB → ECS Fargate の Spring Boot）を同じ URL で配り、データは RDS（PostgreSQL 17）、添付は S3 に置きます。',
    stack: [
      { label: 'API', value: 'Java 21・Spring Boot 4.1・Spring Security（JWT を Cookie で）・Spring Data JPA・Flyway・WebSocket（STOMP）' },
      { label: '画面', value: 'TypeScript・React 19・Vite・React Router・CSS Modules' },
      { label: 'データベース', value: 'PostgreSQL 17（検索の索引は pg_bigm）' },
      { label: 'テスト', value: 'JUnit・Testcontainers・Vitest・Testing Library・Playwright（E2E）・k6（性能）' },
      { label: '公開', value: 'AWS（CloudFront・ALB・ECS Fargate・RDS・S3）を Terraform で作る' },
      { label: 'CI・CD', value: 'GitHub Actions（テスト・lint・E2E・自動反映）、Claude Code による PR の自動レビュー' },
    ],
    diagram: {
      width: 860,
      height: 330,
      groups: [{ label: 'AWS', x: 160, y: 14, w: 692, h: 300 }],
      nodes: [
        { id: 'browser', label: 'ブラウザ', sub: 'React 19', x: 76, y: 160, kind: 'client' },
        { id: 'cf', label: 'CloudFront', sub: 'HTTPS', x: 250, y: 160, kind: 'edge' },
        { id: 'web', label: 'S3', sub: '画面のビルド', x: 420, y: 66, kind: 'data' },
        { id: 'alb', label: 'ALB', sub: '/api/*', x: 420, y: 160, kind: 'edge' },
        { id: 'app', label: 'ECS Fargate', sub: 'Spring Boot・STOMP', x: 594, y: 160, kind: 'compute' },
        { id: 'rds', label: 'RDS', sub: 'PostgreSQL 17', x: 770, y: 160, kind: 'data' },
        { id: 'files', label: 'S3', sub: '添付（非公開）', x: 594, y: 262, kind: 'data' },
      ],
      edges: [
        { from: 'browser', to: 'cf' },
        { from: 'cf', to: 'web' },
        { from: 'cf', to: 'alb' },
        { from: 'alb', to: 'app' },
        { from: 'app', to: 'rds' },
        { from: 'app', to: 'files' },
        { from: 'browser', to: 'files', label: '署名付き URL', dashed: true, below: true },
      ],
    },
    tests: { api: 566, ui: 355, e2e: 113 },
    acceptance: {
      date: '2026-11-19',
      facts: [
        { label: '要件 ID', value: '243 個すべてにテストを対応づけ（テスト以外で確かめる 9 個を除く）' },
        { label: '自動テスト', value: 'API 566 件・画面 355 件' },
        { label: 'E2E', value: '7 つの環境の代わりのブラウザで 113 件すべて合格' },
        { label: 'リアルタイム通信', value: '違う環境のブラウザの組み合わせ 5 つすべて合格' },
      ],
      note: '性能は一部の条件（50 人の負荷）で目標を少し超えました。原因の検索の索引は後で直しましたが、公開先での測り直しはしていません。',
    },
    docs: FULL_DOCS,
    screenshots: [
      { src: 'images/raisechat-channel.png', alt: '左にチャンネルと DM の一覧、右に画像つきのメッセージ・リアクション・メンションが並ぶチャンネル画面', caption: 'チャンネル' },
      { src: 'images/raisechat-thread.png', alt: '画像の投稿に 3 件の返信が並ぶスレッドのパネル', caption: 'スレッド' },
      { src: 'images/raisechat-channel-mobile.png', alt: 'スマートフォン幅のチャンネル画面', caption: 'スマートフォン', narrow: true },
    ],
    video: {
      src: 'images/raisechat-demo.mp4',
      description: 'メンションを付けてメッセージを送ると、相手の返事がリアルタイムに届く。リアクションを付け、スレッドで返信し、届いた DM に返す。',
      seconds: 30,
    },
  },
  {
    id: 'raise-timeline',
    accent: '#38bdf8',
    name: 'Raise timeline',
    kind: 'X 風のタイムライン型 SNS',
    summary:
      '「インプレッション数を出さない・リツイートがない」SNS です。数字や拡散を気にせず、フォローした人どうしで文章と画像を投稿し、いいね・コメントで反応できます。',
    repo: `${GITHUB}/raise-timeline`,
    status: '2026-11-01 受け入れ完了',
    tags: ['Spring Boot', 'React', 'PostgreSQL', 'Amazon S3', 'ECS Fargate', 'Terraform', 'Playwright', 'k6', 'GitHub Actions'],
    features: [
      'ユーザー登録・ログイン（JWT 認証）。5 回続けて失敗したら 15 分間ロック',
      'タイムライン（フォロー中・すべて）を新しい順に 20 件ずつ',
      '280 文字までの文章に画像を 4 枚まで添えて投稿、編集・削除',
      'いいね・コメント、承認なしのフォロー',
      'ユーザー ID・表示名の部分一致でのユーザー検索',
    ],
    highlights: [
      {
        title: 'JWT を JavaScript から読めなくする',
        body: 'JWT（15 分）とリフレッシュトークン（14 日）を HttpOnly の Cookie に入れ、XSS で盗まれないようにしました。リフレッシュトークンはハッシュだけを持ち、使うたびに新しくして、古いものが使われたら盗まれたとみなしてその人のログインを全部切ります。',
      },
      {
        title: '投稿と画像の保存を食い違わせない',
        body: 'S3 への保存に失敗したら投稿を作らず、データベースへの保存に失敗したら S3 に置いた画像を消します。削除は データベース → S3 の順にし、S3 で消せなかったものは記録して後で消します。',
      },
      {
        title: '部分一致の検索を索引で速くする',
        body: 'ユーザー ID・表示名に pg_trgm の GIN 索引を張り、LIKE \'%…%\' でも全件を調べずに済むようにしました。並びは ID の完全一致 → 前方一致 → 表示名の前方一致 → それ以外です。',
      },
      {
        title: 'NAT ゲートウェイを使わずに費用を抑える',
        body: 'Fargate のタスクはパブリックサブネットに置き、ALB からの通信だけを受け付けるようにして、NAT ゲートウェイ（月 7,000 円ほど）を使わずに済ませました。',
      },
    ],
    architecture:
      'CloudFront から画面（S3）と API（ALB → ECS Fargate）を同じ URL で配ります。/api/* だけを ALB に送るので、Cookie と CSRF 対策が簡単になり、CORS の設定も要りません。',
    stack: [
      { label: '画面', value: 'React 19・TypeScript・Vite・React Router' },
      { label: 'API', value: 'Java 21・Spring Boot 4（Web MVC・Data JPA・Validation・Security・Actuator）・Flyway' },
      { label: 'データベース', value: 'PostgreSQL 17（ユーザー検索は pg_trgm の索引）' },
      { label: '画像', value: 'S3（自動テストは MinIO）・AWS SDK for Java 2.x' },
      { label: '公開', value: 'AWS（CloudFront・ALB・ECS Fargate・ECR・RDS・S3・Parameter Store・CloudWatch）を Terraform で作る' },
      { label: 'CI', value: 'GitHub Actions（PR ごとに画面・API・Terraform のチェックとテスト）' },
    ],
    diagram: {
      width: 860,
      height: 330,
      groups: [{ label: 'AWS', x: 160, y: 14, w: 692, h: 300 }],
      nodes: [
        { id: 'browser', label: 'ブラウザ', sub: 'React 19', x: 76, y: 160, kind: 'client' },
        { id: 'cf', label: 'CloudFront', sub: 'HTTPS', x: 250, y: 160, kind: 'edge' },
        { id: 'web', label: 'S3', sub: '画面のビルド', x: 420, y: 66, kind: 'data' },
        { id: 'alb', label: 'ALB', sub: '/api/*', x: 420, y: 160, kind: 'edge' },
        { id: 'app', label: 'ECS Fargate', sub: 'Spring Boot', x: 594, y: 160, kind: 'compute' },
        { id: 'rds', label: 'RDS', sub: 'PostgreSQL 17', x: 770, y: 160, kind: 'data' },
        { id: 'files', label: 'S3', sub: '画像（非公開）', x: 594, y: 262, kind: 'data' },
      ],
      edges: [
        { from: 'browser', to: 'cf' },
        { from: 'cf', to: 'web' },
        { from: 'cf', to: 'alb' },
        { from: 'alb', to: 'app' },
        { from: 'app', to: 'rds' },
        { from: 'app', to: 'files' },
        { from: 'browser', to: 'files', label: '署名付き URL', dashed: true, below: true },
      ],
    },
    tests: { api: 551, ui: 331, e2e: 85 },
    acceptance: {
      date: '2026-11-01',
      facts: [
        { label: '自動テスト', value: 'API 551 件・画面 331 件すべて合格' },
        { label: 'E2E', value: '7 つの環境で 85 件すべて合格' },
        { label: '性能', value: '公開先（AWS）で測った目標（N-1〜N-5）をすべて達成' },
      ],
    },
    docs: FULL_DOCS,
    screenshots: [
      { src: 'images/raise-timeline-timeline.png', alt: 'フォローした人の文章と画像の投稿が新しい順に並ぶタイムライン画面', caption: 'タイムライン' },
      { src: 'images/raise-timeline-post-detail.png', alt: '投稿の本文・画像・いいね・コメントを表示する投稿の詳細画面', caption: '投稿の詳細' },
      { src: 'images/raise-timeline-profile.png', alt: 'フォロー・フォロワーの件数と投稿が並ぶプロフィール画面', caption: 'プロフィール' },
      { src: 'images/raise-timeline-timeline-mobile.png', alt: 'スマートフォン幅のタイムライン画面', caption: 'スマートフォン', narrow: true },
    ],
  },
  {
    id: 'booklog',
    accent: '#f5a524',
    name: 'BookLog',
    kind: '読書記録・レビュー共有',
    summary:
      'ISBN か書名で本を探し、星・感想・写真でレビューを書いて共有する読書記録アプリです。「読みたい・読書中・読了」の本棚、フォロー、コメントもあります。',
    repo: `${GITHUB}/booklog`,
    status: '2026-11-07 受け入れ完了',
    tags: ['Spring Boot', 'React', 'PostgreSQL', 'Amazon S3', 'ECS Fargate', 'Terraform', 'Playwright', 'k6', 'GitHub Actions'],
    features: [
      'ISBN・書名での書籍検索と、Google Books API からの本の取り込み',
      '星（1〜5）・感想・写真でのレビュー',
      '「読みたい・読書中・読了」の本棚',
      '「参考になった」・コメント・フォロー・タイムライン',
      'プロフィールと退会',
    ],
    highlights: [
      {
        title: '外部 API の鍵を画面に渡さない',
        body: 'Google Books API は API サーバーからだけ呼び、API キーは環境変数で渡して、画面にもリポジトリにも置きません。',
      },
      {
        title: 'E2E では外部 API を偽物に差し替える',
        body: 'E2E は本物の API サーバーと DB につなぎ、何人かのユーザーを別々のブラウザで操作して、相手の画面と DB の中身まで確かめます。Google Books API だけは偽物のサーバーに向け、結果が外部に左右されないようにしました。',
      },
      {
        title: 'API の仕様書と画面の型をずらさない',
        body: 'API の仕様書（OpenAPI）をコードから書き出し、画面が使う API の型をそこから作ります。仕様書が変わればテストが失敗するので、API と画面の食い違いに気づけます。',
      },
      {
        title: '予算に合わせて動かす時間を決める',
        body: '常に動かすと月 11,500 円ほどかかり、予算（月 10,000 円）を超えるため、使う時間だけ動かす運用にしました。写真の保存は S3 ゲートウェイエンドポイントを通し、インターネットに出しません。',
      },
    ],
    architecture:
      'CloudFront から画面と API（ECS Fargate の Spring Boot）を配り、データは RDS（PostgreSQL）、レビューの写真は S3 に置きます。本の情報は Google Books API から取り込みます。',
    stack: [
      { label: 'API', value: 'Java 21・Spring Boot・Spring Security・Spring Data JPA・Flyway' },
      { label: '画面', value: 'TypeScript・React・Vite' },
      { label: 'データベース', value: 'PostgreSQL' },
      { label: '外部 API', value: 'Google Books API' },
      { label: 'テスト', value: 'JUnit・Testcontainers・Vitest・Playwright（E2E）・k6（性能）' },
      { label: '公開', value: 'AWS（CloudFront・ECS Fargate・RDS・S3）を Terraform で作る' },
    ],
    diagram: {
      width: 1040,
      height: 330,
      groups: [{ label: 'AWS', x: 160, y: 14, w: 692, h: 300 }],
      nodes: [
        { id: 'browser', label: 'ブラウザ', sub: 'React', x: 76, y: 160, kind: 'client' },
        { id: 'cf', label: 'CloudFront', sub: 'HTTPS', x: 250, y: 160, kind: 'edge' },
        { id: 'web', label: 'S3', sub: '画面のビルド', x: 420, y: 66, kind: 'data' },
        { id: 'alb', label: 'ALB', sub: '/api/*', x: 420, y: 160, kind: 'edge' },
        { id: 'app', label: 'ECS Fargate', sub: 'Spring Boot', x: 594, y: 160, kind: 'compute' },
        { id: 'rds', label: 'RDS', sub: 'PostgreSQL', x: 770, y: 160, kind: 'data' },
        { id: 'files', label: 'S3', sub: '写真（非公開）', x: 594, y: 262, kind: 'data' },
        { id: 'books', label: 'Google Books', sub: '外部 API', x: 958, y: 66, kind: 'external' },
      ],
      edges: [
        { from: 'browser', to: 'cf' },
        { from: 'cf', to: 'web' },
        { from: 'cf', to: 'alb' },
        { from: 'alb', to: 'app' },
        { from: 'app', to: 'rds' },
        { from: 'app', to: 'files' },
        { from: 'app', to: 'books', label: 'API キーつき', dashed: true, above: true },
        { from: 'browser', to: 'files', label: '署名付き URL', dashed: true, below: true },
      ],
    },
    tests: { api: 537, ui: 279, e2e: 138 },
    acceptance: {
      date: '2026-11-07',
      facts: [
        { label: '要件 ID', value: '173 個すべてにテストがあり、すべて合格' },
        { label: '自動テスト', value: 'API 537 件・画面 279 件' },
        { label: 'E2E', value: '7 つの環境の代わりのブラウザで 138 件すべて合格' },
        { label: '性能', value: '公開先（AWS）で N-1〜N-6 すべて合格' },
        { label: '不具合', value: '残っているものなし' },
      ],
    },
    docs: FULL_DOCS,
    screenshots: [
      { src: 'images/booklog-timeline.png', alt: 'フォローした人のレビューが、本の表紙・星・感想・写真とともに並ぶタイムライン', caption: 'タイムライン' },
      { src: 'images/booklog-book.png', alt: '表紙・平均の星・紹介文・読書ステータスのボタンと、レビューの一覧が並ぶ本のページ', caption: '本のページ' },
      { src: 'images/booklog-bookshelf.png', alt: 'プロフィールの本棚。読了の本が表紙で並ぶ', caption: '本棚' },
      { src: 'images/booklog-timeline-mobile.png', alt: 'スマートフォン幅のタイムライン', caption: 'スマートフォン', narrow: true },
    ],
    video: {
      src: 'images/booklog-demo.mp4',
      description: '書名で本を探して 1 冊を開き、星 5 つと感想でレビューを書く。タイムラインからほかの人のレビューを開き、コメントする。',
      seconds: 25,
    },
  },
  {
    id: 'kadai',
    accent: '#34d399',
    name: 'kadai',
    kind: 'Trello 風のタスク管理',
    summary:
      'カードをリスト（やること・作業中・完了）に並べ、ドラッグ＆ドロップで進み具合を管理するアプリです。最初に作ったアプリで、AWS に誰でも触れるデモ環境として公開・運用しました。',
    repo: `${GITHUB}/kadai`,
    status: 'AWS でデモ環境として運用（今は環境を消してある）',
    tags: ['Spring Boot', 'React', 'PostgreSQL', 'EC2', 'Terraform', 'Playwright', 'GitHub Actions'],
    features: [
      'リストとカードの追加・編集・削除',
      'ドラッグ＆ドロップでの並べ替え・移動（キーボードでも操作できる）',
      '期限（近いと黄色、過ぎると赤）と優先順位、期限順の並べ替え',
      'タイトル・リスト・優先順位・期限での検索',
      'ダークモード',
    ],
    highlights: [
      {
        title: 'キーボードでも使える',
        body: 'ドラッグ＆ドロップを Space・矢印キーでも操作でき、削除の確認は alertdialog（Esc で閉じる・閉じたらフォーカスを戻す）にしました。lint（oxlint の jsx-a11y）でアクセシビリティもチェックしています。',
      },
      {
        title: '公開環境で見つけた不具合を、テストで再現してから直す',
        body: '別のリストのカードの境目にドロップすると画面が真っ白になる不具合を、ドロップする位置を変えながら再現し、修正前のコードで失敗する E2E テストを書いてから当たり判定を直しました。',
      },
      {
        title: '保存の失敗を分かる言葉で伝える',
        body: 'API のエラーは RFC 9457 の Problem Details で返し、画面はその理由を表示して、表示を DB の状態に戻します。',
      },
      {
        title: '費用を抑えて運用する',
        body: '普段は止めておき、見せるときだけ起動しました。止め忘れても毎日 5:00 に自動で止まり、デモ環境は毎日 4:00 にサンプルのデータに戻ります。DB のパスワードは Secrets Manager で 7 日ごとに自動で変わります。',
      },
    ],
    architecture:
      'CloudFront → EC2（nginx が画面と /api/* を振り分け、Spring Boot が API を返す）→ RDS（PostgreSQL 17）。画面と API を同じ URL で返すので、CORS の設定が要りません。',
    stack: [
      { label: '画面', value: 'React 19・TypeScript・Vite・dnd-kit' },
      { label: 'API', value: 'Java 21・Spring Boot 4（Web MVC・Data JPA・Validation）・Flyway' },
      { label: 'データベース', value: 'PostgreSQL 17' },
      { label: 'テスト', value: 'JUnit 5・Testcontainers・Vitest・Playwright、oxlint・spring-javaformat・SpotBugs・tflint' },
      { label: '公開', value: 'AWS（CloudFront・EC2・RDS・Secrets Manager・EventBridge Scheduler）を Terraform で作る' },
    ],
    diagram: {
      width: 860,
      height: 300,
      groups: [
        { label: 'AWS', x: 160, y: 14, w: 692, h: 272 },
        { label: 'EC2', x: 334, y: 46, w: 346, h: 220 },
      ],
      nodes: [
        { id: 'browser', label: 'ブラウザ', sub: 'React 19', x: 76, y: 150, kind: 'client' },
        { id: 'cf', label: 'CloudFront', sub: 'HTTPS', x: 250, y: 150, kind: 'edge' },
        { id: 'nginx', label: 'nginx', sub: '振り分け', x: 420, y: 150, kind: 'edge' },
        { id: 'app', label: 'Spring Boot', sub: '/api/*', x: 594, y: 100, kind: 'compute' },
        { id: 'www', label: '画面', sub: 'React のビルド', x: 594, y: 214, kind: 'data' },
        { id: 'rds', label: 'RDS', sub: 'PostgreSQL 17', x: 770, y: 100, kind: 'data' },
        { id: 'sm', label: 'Secrets Manager', sub: 'DB の鍵', x: 770, y: 214, kind: 'data' },
      ],
      edges: [
        { from: 'browser', to: 'cf' },
        { from: 'cf', to: 'nginx' },
        { from: 'nginx', to: 'app' },
        { from: 'nginx', to: 'www' },
        { from: 'app', to: 'rds' },
        { from: 'app', to: 'sm', dashed: true },
      ],
    },
    docs: [
      { label: '要件定義書', path: 'docs/要件定義書.md' },
      { label: '公開環境', path: 'docs/公開環境.md' },
    ],
    screenshots: [
      { src: 'images/kadai-demo.gif', alt: 'マウスでのドラッグとキーボードでカードを動かす様子', caption: 'マウスとキーボードでカードを動かす' },
      { src: 'images/kadai-board.png', alt: 'やること・作業中・完了のリストにカードが並ぶボード', caption: 'ボード' },
      { src: 'images/kadai-search.png', alt: 'タイトル・リスト・優先順位・期限で絞り込む検索', caption: '検索' },
      { src: 'images/kadai-board-dark.png', alt: 'ダークモードのボード', caption: 'ダークモード' },
    ],
  },
  {
    id: 'events',
    accent: '#f472b6',
    name: 'events',
    kind: 'イベント・予定管理',
    summary:
      'イベント・予定を日時とステータス（予定・進行中・完了）で管理し、月・週のカレンダーで見られるアプリです。Next.js・Prisma・MySQL で作りました。',
    repo: `${GITHUB}/events`,
    status: 'AWS に公開（今は環境を消してある）',
    tags: ['Next.js', 'React', 'MySQL', 'EC2', 'Terraform', 'Playwright', 'GitHub Actions'],
    features: [
      'イベントの作成・一覧・詳細・編集・削除',
      '日本時間での入力・表示、終日・日をまたぐイベント',
      '日時から「今ならこのステータス」を提案',
      '月・週のカレンダー',
      'ステータス・期間・キーワードでの絞り込み（条件は URL に入る）',
      'スマートフォン幅（360px）とダークモード',
    ],
    highlights: [
      {
        title: '日時からステータスを提案する',
        body: '作成フォームの既定値と編集フォームのボタンで「今ならこのステータス」を示し、終了を過ぎて完了でないもの・開始を過ぎて予定のままのものは色で知らせます。',
      },
      {
        title: '絞り込みの条件を URL に持たせる',
        body: 'ステータス・期間・キーワード・並び順と、カレンダーの表示中の月・週を URL に入れるので、再読み込みや URL の共有でも同じ結果になります。',
      },
      {
        title: '保存の失敗に強い',
        body: '保存に失敗したら理由を表示し、入力内容は消しません。入力は Zod で画面と API の両方で確かめます。',
      },
    ],
    architecture:
      'CloudFront → EC2（nginx → Next.js）→ RDS（MySQL 8.4）。画面と API（Route Handler）を Next.js 1 つで作りました。',
    stack: [
      { label: '画面＋API', value: 'Next.js 16（App Router・Route Handler）・React 19・TypeScript・CSS Modules・Zod' },
      { label: 'データベース', value: 'MySQL 8.4・Prisma 7' },
      { label: 'テスト', value: 'Vitest・Testing Library・Playwright（E2E）' },
      { label: '公開', value: 'AWS（CloudFront・EC2・RDS・Secrets Manager・EventBridge Scheduler）・Terraform・nginx' },
      { label: 'CI', value: 'GitHub Actions（書式・lint・型チェック・テスト・ビルド・E2E・Terraform）' },
    ],
    diagram: {
      width: 860,
      height: 300,
      groups: [
        { label: 'AWS', x: 160, y: 14, w: 692, h: 272 },
        { label: 'EC2', x: 334, y: 46, w: 346, h: 170 },
      ],
      nodes: [
        { id: 'browser', label: 'ブラウザ', sub: 'React 19', x: 76, y: 130, kind: 'client' },
        { id: 'cf', label: 'CloudFront', sub: 'HTTPS', x: 250, y: 130, kind: 'edge' },
        { id: 'nginx', label: 'nginx', sub: ':80', x: 420, y: 130, kind: 'edge' },
        { id: 'app', label: 'Next.js', sub: '画面と API', x: 594, y: 130, kind: 'compute' },
        { id: 'rds', label: 'RDS', sub: 'MySQL 8.4', x: 770, y: 130, kind: 'data' },
        { id: 'sm', label: 'Secrets Manager', sub: 'DB の鍵', x: 770, y: 244, kind: 'data' },
      ],
      edges: [
        { from: 'browser', to: 'cf' },
        { from: 'cf', to: 'nginx' },
        { from: 'nginx', to: 'app' },
        { from: 'app', to: 'rds' },
        { from: 'app', to: 'sm', dashed: true },
      ],
    },
    docs: [
      { label: '要件定義書', path: 'docs/要件定義書.md' },
      { label: '公開環境', path: 'docs/公開環境.md' },
    ],
    screenshots: [
      { src: 'images/events-list.png', alt: '日付ごとの見出しでイベントが並ぶ一覧画面', caption: '一覧' },
      { src: 'images/events-calendar-week.png', alt: '時刻のあるイベントが時間軸の上に並ぶ週表示', caption: 'カレンダー（週）' },
      { src: 'images/events-calendar-month.png', alt: '日ごとにイベントが並ぶ月表示', caption: 'カレンダー（月）' },
      { src: 'images/events-edit-suggestion.png', alt: '日時から見て自然なステータスを提案する編集フォーム', caption: 'ステータスの提案' },
      { src: 'images/events-list-mobile-dark.png', alt: 'スマートフォン幅・ダークモードの一覧画面', caption: 'スマートフォン（ダーク）', narrow: true },
    ],
  },
]

export function findApp(id: string | undefined): AppEntry | undefined {
  return APPS.find((app) => app.id === id)
}

export function docUrl(app: AppEntry, doc: DocLink): string {
  return `${app.repo}/blob/main/${doc.path}`
}
