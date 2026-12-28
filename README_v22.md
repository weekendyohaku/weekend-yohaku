# 週末の余白 v22

## 公開
GitHub Pages: main / root を維持してください。

## 主な構成
- `data/spots.json`: 既存50施設＋v22追加フィールド（旧フィールドも維持）
- `data/articles.json`: 既存10記事
- `spots/<slug>/index.html`: 施設詳細ページ
- `areas/<ward-slug>/index.html`: 区別ページ。掲載数が少ない区は noindex
- `genres/<genre-slug>/index.html`: ジャンル別ページ
- `information-policy.html`: 情報掲載・編集方針
- `advertising.html`: 広告・アフィリエイトポリシー
- `contact.html`: 問い合わせ窓口準備中（noindex、sitemap対象外）
- `tracking.js`: 施設詳細ページの公式サイト遷移計測

## 重要なデータ上の注意
- 既存50件の施設ID、旧category、status、url、checked等を維持しています。
- `fee_type` は既存statusを機械的に正規化した値です。料金・無料条件を再調査した結果ではありません。
- `facility_status` は既存データに「一時休館」と明記された2件のみ一時休館、それ以外は「未確認」としています。通常営業中とは推定していません。
- `coordinate_status` は既存座標を公式照合したものではありません。詳細ページでは概略・未検証の注意を表示します。
- 施設情報の公式再確認は別途必要です。新しい営業時間・料金・アクセス情報は創作していません。

## GA4
測定ID `G-C1P66RSFGY` を維持。追加イベント: `search_keyword`, `search_filter_change`, `search_reset`, `map_view`, `select_facility`, `view_facility_detail`, `official_site_click`。検索条件は無料区分・施設公開状況を分離。

## 広告
広告枠はホーム検索・施設詳細・記事ページに非表示の受け皿を用意しています。広告の実配信コードは未導入。AdSense承認・広告コード取得後に別途実装してください。

## 問い合わせ
`contact.html` は窓口準備中を明示します。フォーム送信・メール受付機能はありません。

## 独自ドメイン移行
現行canonicalとsitemapはGitHub Pages URLです。独自ドメイン取得・DNS接続後、canonical / OGP / sitemap / robots / 構造化データのURLを一括更新してからSearch Consoleで移行手続きを行ってください。

## GitHub更新
ZIP展開後の全ファイル・フォルダをリポジトリのrootへアップロードし、同一コミットで更新してください。既存ファイルを先に削除する必要はありません。
