# 会社情報・問い合わせ・個人情報・SEO

## 確定している会社情報

[company.ts](../../src/constants/company.ts) の `constructionLicense`（建設業許可番号）、`insurance`（加入保険）、`lineUrl`（LINE通話）、`lineAddUrl`（友だち追加）は確定済みです。

## 確認中・Mockの情報

次の情報は確認が完了するまで確定値として扱わないでください。

- 保有資格：Mock
- 施工対応地域の具体的な市町村名：確認中

これらを変更する場合は、ユーザーから明示された確定情報だけを使用してください。

## 問い合わせと営業案内

- 問い合わせ導線の優先順位はLINE通話、LINEチャット、メールの順とする。ContactにはLINE通話とLINEチャットだけを表示し、メールはフッターの控えめなテキストリンクとして残す
- LINE通話は「電話のように直接話せる推奨手段」として案内し、固定電話がない事情や社長個人の携帯番号はサイト上で説明・公開しない
- 営業向けの訴求文言は「ご要望に合わせ、柔軟に対応」を使用する
- 「見積り無料」「小規模工事歓迎」などの追加訴求は、現時点ではファーストビューへ掲載しない

## 採用条件

- 採用ページの1日の流れと「残業は月3時間以内がほとんど」は社長確認済み
- 掲載中の採用条件・募集要件は確定済みです。更新先は [recruitment.ts](../../src/constants/recruitment.ts) です。

## SEO・構造化データ

- metadata、Open Graph、sitemap、robots、JSON-LDのURLは `https://toyama-kensetsu.com`（wwwなし）に統一する
- 存在しないOGP画像を参照しない
- LocalBusinessの `telephone` にFAX番号を設定しない
- FAXを構造化データへ載せる場合は `faxNumber` を使用する
- トップページ、会社案内ページ、採用ページで適切なtitleとdescriptionを設定する

## プライバシーポリシー（`/privacy`）

Header → Privacy Policy → Footer

LINEやメールで氏名、連絡先、応募内容、工事相談内容を受け取るため、`/privacy` にプライバシーポリシーを掲載し、全ページのフッターからリンクします。

- 工事に必要な場合は、必要最小限の情報を協力会社または業務委託先へ共有する可能性がある
- LINE通話は録音しない
- 不採用者の情報は、選考終了後、保管の必要がなくなり次第速やかに削除または廃棄する
- 採用者の情報は雇用管理に必要な範囲で利用する
- Google Analytics 4を使用し、利用目的、Cookie等の取り扱い、Google公式のデータ利用説明を `/privacy` に掲載する
- Google Signalsと広告パーソナライズは無効、データ保持期間は2か月とし、詳細は [GA4運用ガイド](../analytics-operations.md) で管理する
