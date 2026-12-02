// トップに出す紹介・数字・進め方・技術。数字は各アプリの検収書から取る（出典は FIGURES_SOURCE）

export type Figure = {
  value: number
  unit: string
  label: string
}

export const FIGURES: Figure[] = [
  { value: 5, unit: 'つ', label: '作ったアプリ' },
  { value: 3, unit: 'つ', label: '要件定義から受け入れ（検収）まで終えたアプリ' },
  { value: 2619, unit: '件', label: '自動テスト（API・画面）' },
  { value: 336, unit: '件', label: 'E2E テスト（7 つのブラウザ環境）' },
]

export const FIGURES_SOURCE =
  '自動テストと E2E の件数は、RaiseChat・Raise timeline・BookLog の受け入れのときの合計です（各リポジトリの検収書）。'

export type Step = {
  title: string
  body: string
  outputs: string[]
}

export const PROCESS: Step[] = [
  {
    title: '要件を決める',
    body: '何を作るか・どこまでできれば合格かを先に文書にし、機能ごとに要件 ID を振ります。',
    outputs: ['要件定義書', '機能定義書'],
  },
  {
    title: '設計する',
    body: '画面・データ・インフラの設計と、使う技術とその理由を決めます。',
    outputs: ['基本設計書', '画面・データ・インフラ設計書', '技術スタック定義書'],
  },
  {
    title: '計画を立てる',
    body: '作る順番を小さな単位に分け、1 つずつ Issue にします。',
    outputs: ['開発計画書'],
  },
  {
    title: '作る',
    body: 'Issue → ブランチ → Pull Request → CI（lint・テスト・E2E）→ レビュー → squash マージ。main への直接の push は git のフックで止めます。',
    outputs: ['Pull Request', 'GitHub Actions'],
  },
  {
    title: '確かめる',
    body: '要件 ID ごとにテストを対応づけ、7 つのブラウザ環境の E2E と、AWS 上での性能テスト（k6）を行います。',
    outputs: ['テスト仕様書', '要件 ID とテストの対応表', '性能テスト報告書'],
  },
  {
    title: '公開して受け入れる',
    body: 'Terraform で AWS に公開し、合格の条件を 1 つずつ確かめます。費用をかけないよう、受け入れの後は環境を消します。',
    outputs: ['検収書', '操作マニュアル'],
  },
]

export const AI_NOTE =
  '文書とコードの多くは AI のコーディングエージェント Claude Code と一緒に書いています。方針の決定と、Pull Request を確認してマージするかどうかの判断は自分で行いました。'

export type SkillGroup = {
  area: string
  items: string[]
}

export const SKILLS: SkillGroup[] = [
  { area: 'バックエンド', items: ['Java 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'WebSocket（STOMP）', 'Flyway', 'Next.js（Route Handler）'] },
  { area: 'フロントエンド', items: ['TypeScript', 'React 19', 'Vite', 'React Router', 'CSS Modules'] },
  { area: 'データベース', items: ['PostgreSQL', 'MySQL', 'Prisma'] },
  { area: 'インフラ', items: ['AWS（CloudFront・ALB・ECS Fargate・EC2・RDS・S3・Secrets Manager）', 'Terraform', 'Docker'] },
  { area: 'テスト・CI', items: ['JUnit 5', 'Testcontainers', 'Vitest', 'Testing Library', 'Playwright', 'k6', 'GitHub Actions'] },
]

/** ヒーローの下を流れる技術の名前（飾り） */
export const MARQUEE = [
  'Java 21',
  'Spring Boot 4',
  'Spring Security',
  'WebSocket / STOMP',
  'React 19',
  'TypeScript',
  'Vite',
  'Next.js 16',
  'PostgreSQL 17',
  'MySQL 8.4',
  'Flyway',
  'Prisma',
  'Terraform',
  'AWS ECS Fargate',
  'CloudFront',
  'RDS',
  'S3',
  'GitHub Actions',
  'Playwright',
  'Testcontainers',
  'k6',
  'Docker',
]

export const GITHUB_PROFILE = 'https://github.com/y0408e0301-star'
