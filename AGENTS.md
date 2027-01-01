# 株式会社 外山建設 コーポレートサイト

株式会社 外山建設（新潟県三条市）の公式サイトです。優先順位は次の通りです。

1. 作業員を1名採用する
2. 工事の相談・依頼を獲得する
3. 小さな会社ならではの人柄、親しみやすさ、安心感を伝える

主な採用対象は20代〜40代の男性です。スマートフォンを優先し、営業CTAより採用CTAを優先します。
社長と役員の2人を中心に運営する小さな会社の入りやすい雰囲気と信頼感を、自然なカラー写真と余白で伝えます。
白を基調に淡いブルーグレー、ネイビー、ブロンズを使い、華やかにしすぎないでください。

## 作業前に読む仕様書

変更内容に該当する資料を作業前にすべて読んでください。ページのUIを変える場合は、そのページの仕様とデザイン・レスポンシブの共通仕様を併せて確認します。

| 作業内容                                        | 参照先                                                                          |
| ----------------------------------------------- | ------------------------------------------------------------------------------- |
| デザイン、画像、動き、アクセシビリティ          | [デザイン](docs/specs/design.md)                                                |
| 画面幅、改行、タップ領域                        | [レスポンシブ](docs/specs/responsive.md)                                        |
| ヘッダー、フッター、ナビ、LINE、Contact・Apply  | [共通UI](docs/specs/common.md)                                                  |
| `/`                                             | [トップページ](docs/specs/home.md)                                              |
| `/company`                                      | [会社案内](docs/specs/company.md)                                               |
| `/recruit`                                      | [採用](docs/specs/recruit.md)                                                   |
| 会社情報、問い合わせ、採用条件、`/privacy`、SEO | [業務・個人情報](docs/specs/business.md)                                        |
| アクセス解析                                    | [GA4運用](docs/analytics-operations.md)                                         |
| セキュリティ                                    | [運用](docs/security-operations.md)・[防御用ヘッダー](docs/security-headers.md) |

- 古い要件定義書や掲載文と食い違う場合は、現行実装と本ファイル、最新の `docs/specs/` を優先してください。
- 仕様変更時は該当する仕様書を更新し、ここには全作業に共通する指示だけを残します。調査・計測結果はIssueや検証記録に残します。

## 情報管理と禁止事項

- 会社情報・連絡先は [company.ts](src/constants/company.ts)、採用条件・募集要件は [recruitment.ts](src/constants/recruitment.ts) をそれぞれ唯一の情報源とします。
- 保有資格はMock、具体的な施工対応市町村は確認中です。未確定情報は推測で補わず、ユーザーが明示した確定情報だけを反映します。
- 公開用の固定電話番号はなく、電話窓口はLINE通話です。架空の番号や `tel:` リンクを追加せず、FAXを電話番号として表示・登録しないでください。社長個人の携帯番号も公開しません。
- 施工実績セクションは将来追加予定です。現時点では実装しません。

## 技術構成とコーディング規約

Next.js App Router、TypeScript、Tailwind CSS、静的エクスポート（`output: "export"`）を維持します。
テストはVitest / Testing Library、静的検査と整形はESLint / Prettierを使います。Cloudflare Pagesの本番ブランチは `main` です。

- 原則として1ファイル1コンポーネント
- コンポーネント名とファイル名はPascalCase
- 会社情報、連絡先、採用条件など再利用する値は定数へ集約する
- ContactとApplyなど、同じUI・処理の重複は共通化を検討する
- 装飾目的の画像は空のalt、意味のある画像には内容が分かるaltを設定する
- 外部リンクを新しいタブで開く場合は `rel="noopener noreferrer"` を付ける

## 作業時の確認

変更後は内容に応じて次を実行してください。

```bash
npm test -- --run
npm run lint
npm run build
```

- テストやlintの既存エラーを無関係に隠さない
- 主要リンク、LINE通話、友だち追加、メールのhrefを確認する
- 画像やOGPなどの参照先が存在することを確認する
- UI変更時はスマートフォン幅を最優先で確認し、PC表示も壊していないことを確認する
- 公開前にはiPhone Safari、Android Chrome、PCで実機または同等の表示確認を行う

## Git運用

- 作業は `develop` ブランチで行う
- 変更はGitHubの `develop` ブランチへpushする
- Pull Requestは `develop` ブランチから `main` ブランチに向けて作成する
- 新しい作業ブランチは、ユーザーから明示的な指示がない限り作成しない
- コミット、push、Pull Request作成は、ユーザーの依頼がある場合だけ行う
- ユーザーの既存変更を上書き・破棄しない
- コミット前に差分とテスト結果を確認する

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
