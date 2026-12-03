# ポートフォリオ

**サイト：https://y0408e0301-star.github.io/y0408e0301-star/** — 画面・工夫した点・受け入れの結果をアプリごとにまとめています。

Web アプリを、要件定義・設計・実装・テスト・AWS への公開・受け入れまで一通り作っています。主に **Java（Spring Boot）＋ TypeScript（React）＋ PostgreSQL** で作り、AWS の環境は **Terraform** で作ります。

どのアプリも、文書（要件定義書・設計書・開発計画書）を先に書き、Issue → ブランチ → Pull Request → CI（テスト・lint・E2E）→ マージの流れで開発しました。公開環境は費用をかけないよう、受け入れの後に消してあります（各リポジトリの手順で作り直せます）。

文書とコードの多くは AI のコーディングエージェント Claude Code と一緒に書いています。方針の決定と、PR を確認してマージするかどうかの判断は自分で行いました。

## 作ったもの

| アプリ | 内容 | 主な技術 |
| --- | --- | --- |
| [RaiseChat](https://github.com/y0408e0301-star/raisechat) | Slack 風のチャット | Spring Boot・React・PostgreSQL・WebSocket・S3・ECS Fargate |
| [Raise timeline](https://github.com/y0408e0301-star/raise-timeline) | X 風のタイムライン型 SNS | Spring Boot・React・PostgreSQL・JWT・S3・ECS Fargate |
| [BookLog](https://github.com/y0408e0301-star/booklog) | 読書記録・レビュー共有 | Spring Boot・React・PostgreSQL・Google Books API |
| [kadai](https://github.com/y0408e0301-star/kadai) | Trello 風のタスク管理 | Spring Boot・React・PostgreSQL・EC2・RDS |
| [events](https://github.com/y0408e0301-star/events) | イベント・予定管理 | Next.js・Prisma・MySQL・EC2・RDS |

### [RaiseChat](https://github.com/y0408e0301-star/raisechat) — Slack 風のチャット

ワークスペースの中のチャンネルとダイレクトメッセージで、テキスト・画像・動画をリアルタイムにやり取りします。

<img src="https://raw.githubusercontent.com/y0408e0301-star/raisechat/main/docs/images/demo.gif" alt="RaiseChat でメンションを付けて送り、相手の返事がリアルタイムに届き、リアクションとスレッドで返す様子" width="640">

- 招待リンクでの参加、公開・プライベートのチャンネル、スレッド、リアクション、メンション
- WebSocket（STOMP）でのリアルタイム配信と未読・通知、ブラウザから S3 への直接アップロード
- 日本語の部分一致検索（PostgreSQL の pg_bigm）
- GitHub Actions で CI と CD（main へのマージで AWS に自動反映、AWS には OIDC で入る）
- 技術：Java 21・Spring Boot 4.1・Spring Security・React 19・TypeScript・PostgreSQL 17・Terraform（CloudFront・ALB・ECS Fargate・RDS・S3）・Playwright・k6

### [Raise timeline](https://github.com/y0408e0301-star/raise-timeline) — X 風のタイムライン型 SNS

「インプレッション数を出さない・リツイートがない」SNS。フォロー、画像つき投稿、いいね・コメント、ユーザー検索ができます。

<img src="https://raw.githubusercontent.com/y0408e0301-star/raise-timeline/main/docs/images/timeline.png" alt="Raise timeline のタイムライン画面" width="640">

- JWT（HttpOnly Cookie）での認証、ログイン失敗が続いたときのロック
- 受け入れで自動テスト（API 551 件・画面 331 件）と 7 つの環境での E2E（85 件）がすべて合格、AWS 上で測った性能の目標もすべて達成
- 技術：Java 21・Spring Boot 4・React 19・TypeScript・PostgreSQL 17・Terraform（CloudFront・ALB・ECS Fargate・RDS・S3）

### [BookLog](https://github.com/y0408e0301-star/booklog) — 読書記録アプリ

ISBN か書名で本を探し、星・感想・写真でレビューを書いて共有します。「読みたい・読書中・読了」の本棚、フォロー、コメントもあります。

<img src="https://raw.githubusercontent.com/y0408e0301-star/booklog/main/docs/images/demo.gif" alt="BookLog で本を探してレビューを書き、ほかの人のレビューにコメントする様子" width="640">

- Google Books API から本の情報を取り込む（E2E では偽物の API に差し替えて安定させる）
- 技術：Java 21・Spring Boot・React・TypeScript・PostgreSQL・Terraform（AWS）・Playwright・k6

### [kadai](https://github.com/y0408e0301-star/kadai) — Trello 風のタスク管理

カードをリスト（やること・作業中・完了）に並べ、ドラッグ＆ドロップで進み具合を管理します。最初に作ったアプリです。

<img src="https://raw.githubusercontent.com/y0408e0301-star/kadai/main/docs/images/demo.gif" alt="kadai でカードをドラッグとキーボードで動かす様子" width="640">

- マウスに加えてキーボードでもカードを動かせる（dnd-kit）、期限・優先順位・検索、ダークモード
- AWS（CloudFront・EC2・RDS）にデモ環境として公開し、毎日サンプルのデータに戻して運用した
- 技術：Java 21・Spring Boot 4・React 19・TypeScript・Vite・PostgreSQL 17・Terraform・Testcontainers・Playwright

### [events](https://github.com/y0408e0301-star/events) — イベント・予定管理

イベントを日時とステータス（予定・進行中・完了）で管理し、月・週のカレンダーで見られます。

<img src="https://raw.githubusercontent.com/y0408e0301-star/events/main/docs/images/list.png" alt="events の一覧画面" width="640">

- 日時から「今ならこのステータス」を提案、絞り込みの条件を URL に持たせて共有できる
- スマートフォン幅（360px）とダークモードに対応
- 技術：Next.js 16（App Router）・React 19・TypeScript・Prisma 7・MySQL 8.4・Zod・Terraform（CloudFront・EC2・RDS）

## その他

- [kanban](https://github.com/y0408e0301-star/kanban) — kadai を作る前の段階で書いた、かんばん式タスク管理アプリの要件定義・設計の文書（文書のみ）

## よく使う技術

- **バックエンド**：Java 21・Spring Boot（Web MVC・Data JPA・Security・WebSocket）・Flyway・Next.js（Route Handler）
- **フロントエンド**：TypeScript・React 19・Vite・React Router・CSS Modules
- **データベース**：PostgreSQL・MySQL
- **インフラ**：AWS（CloudFront・ALB・ECS Fargate・EC2・RDS・S3・Secrets Manager）・Terraform・Docker
- **テスト・CI**：JUnit 5・Testcontainers・Vitest・Testing Library・Playwright・k6・GitHub Actions
