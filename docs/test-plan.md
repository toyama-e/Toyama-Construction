# 外山建設コーポレートサイト テスト計画

Version 2.1　更新日：2026年12月7日

## 方針

静的サイトで壊れやすい問い合わせ導線と会社情報を自動テストし、表示品質は複数画面幅で手動確認します。ビルド成功も公開前の必須確認に含めます。

## 自動テスト

VitestとTesting Libraryで、会社・採用情報、公開URL、採用・問い合わせ導線、地図、計測を検査します。

| 対象                                                        | 確認内容                               |
| ----------------------------------------------------------- | -------------------------------------- |
| `company.ts`、`recruitment.ts`、`site.ts`                   | 会社・採用情報とサイトURLの定義        |
| `Contact.tsx`、`Footer.tsx`、`Apply.tsx`、`MidApplyCta.tsx` | 採用・問い合わせリンクとページ別の表示 |
| `About.tsx`                                                 | 地図の埋め込みと外部リンク             |
| `analytics.ts`                                              | クリックイベントの送信処理             |

セキュリティヘッダーの生成とGA4の初期化は、別コマンドで検査します。

```bash
npm test -- --run
npm run test:security-headers
```

## 静的検査・ビルド

```bash
npm run lint
npm run build
```

静的エクスポートが成功し、`/`、`/company`、`/recruit`、`/privacy` が生成されることを確認します。

## 手動表示確認

次の順で確認します。

1. 375px：基本のスマートフォン表示
2. 320px：横スクロール、重なり、ボタンのはみ出し
3. 390px：iPhone 14相当
4. 430px：大きめ端末の余白
5. 768px：レイアウト切り替え
6. 1024px、1440px：PC表示

合わせて次を確認します。

- ハンバーガーメニューを開閉できる
- ヘッダーとフッターのページ内リンクが、実際のセクション名とアンカー先に一致する
- 固定ヘッダーが見出しやアンカー先を隠さない
- 主要CTAのタップ領域が44px以上ある
- LINE通話、LINEチャット、メールが正しい宛先を開く
- スマートフォンではQRコードが非表示になる
- 写真・ロゴ・QRコード・OGP画像の参照先が存在する
- `prefers-reduced-motion` で自動アニメーションが実質停止する
- iPhone Safari、Android Chrome、PCブラウザで読める

## 本番公開後の確認

1. Cloudflare PagesのDeploymentsで、`main` の対象コミットがProductionに反映されていることを確認します。
2. 本番ドメインを開き、トップ・会社案内・採用・プライバシーポリシーが表示されることを確認します。トップから採用ページへ進み、募集要項とLINE通話・LINEチャット・メールの宛先を確認します。会社案内の地図と工事相談の入口も確認します。
3. 公開日時、対象コミット、端末・ブラウザ、確認結果を対象のIssueまたはPRに記録します。セキュリティヘッダーやGA4に関わる変更は、[セキュリティヘッダーの検証手順](security-headers.md)と[GA4の運用手順](analytics-operations.md)も参照します。

## 公開で問題が起きたとき

- ビルドが失敗した場合は、Cloudflare PagesのDeploymentsでログを確認し、公開サイトに正常な版が配信されているかを確認します。
- 公開済みの版でページが開かない、応募・相談の窓口が使えないなどの問題が出た場合は、Cloudflareダッシュボードの **Workers & Pages → 対象のPagesプロジェクト → Deployments** を開きます。正常だったProductionデプロイの三点メニューで **Rollback to this deployment** を選び、対象を確認して反映します。手順は[Cloudflare Pages公式ドキュメント](https://developers.cloudflare.com/pages/configuration/rollbacks/)を参照してください。
- 切り戻し後は、Cloudflare PagesのDeploymentsで、切り戻し先として選んだデプロイがProductionで配信中になり、そのコミットが選んだ版と一致することを確認します。次に「本番公開後の確認」の手順2に沿って、4ページの表示と応募・工事相談の導線を再確認します。
- 切り戻した日時、デプロイ、コミット、端末・ブラウザ、確認結果を対象のIssueまたはPRに記録します。GitHubの `main` には元の変更が残るため、原因を修正してから再公開します。

## 将来検討

- Playwrightによる主要導線のE2Eテスト
- axeによるアクセシビリティ自動検査
- Lighthouseによる継続的な性能確認
