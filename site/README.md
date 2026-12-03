# ポートフォリオサイト

作ったアプリをまとめて見せるサイトです。React＋TypeScript＋Vite で作り、GitHub Pages で公開します。何を載せるかは [docs/site-requirements.md](../docs/site-requirements.md) にあります。

公開先：https://y0408e0301-star.github.io/y0408e0301-star/

## 動かす

Node.js 24 を入れておきます。

```
cd site
npm ci
npm run dev        # http://localhost:5173/y0408e0301-star/
```

## チェック

| コマンド | 内容 |
| --- | --- |
| `npm run lint` | oxlint（警告も失敗にする） |
| `npm test` | Vitest＋Testing Library |
| `npm run build` | 型チェックとビルド（`dist/`） |

PR ごとに GitHub Actions（[.github/workflows/site.yml](../.github/workflows/site.yml)）で同じことを行い、main に入ると GitHub Pages に公開します。

## アプリを足す・直す

- 中身は [src/data/apps.ts](src/data/apps.ts)（アプリ）と [src/data/profile.ts](src/data/profile.ts)（紹介・数字・進め方・技術）に書きます。文言は各リポジトリの README・文書に書いてあることだけを使います
- 画面の画像は `public/images/<アプリの id>-<名前>.png` に置きます。操作の動画（MP4）は `public/images/<アプリの id>-demo.mp4` に置き、`apps.ts` の `video` に動画で見せる流れを文で書きます（アプリのページの「操作の動画」に出る）。どちらも各リポジトリの `docs/images/` で撮ったもの（`npm run screenshots`）をコピーします
- リポジトリのルートの [README.md](../README.md)（GitHub のプロフィール）の一覧も合わせて直します
