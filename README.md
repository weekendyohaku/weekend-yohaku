# 週末の余白 — GitHub Pages公開ファイル

## 公開方法
- GitHub Pages: Deploy from a branch / `main` / `/(root)`
- 公開URL: https://weekendyohaku.github.io/weekend-yohaku/

## アップロード
このZIPをPC上で展開し、展開したフォルダの中身をリポジトリのルートへアップロードしてください。ZIPファイル自体をGitHubへ置くだけでは公開されません。

## 構成
- `index.html`: トップページ・スポット検索
- `articles.html`: 読みもの一覧・カテゴリー絞り込み
- `articles/<slug>/index.html`: 検索エンジン向けの個別記事URL
- `article.js`: 個別記事本文の描画
- `data/articles.json`: 記事データ
- `data/spots.json`: 施設データ
- `assets/images/`: オリジナルイラスト
- `sitemap.xml`: 正規URLのみを掲載したXMLサイトマップ
- `robots.txt`: クロール許可とサイトマップ指定

## 注意
- 既存のGoogle Search Console登録は削除せず、公開後に `https://weekendyohaku.github.io/weekend-yohaku/sitemap.xml` を再送信してください。
- 記事URLは従来の `article.html?slug=...` から `articles/<slug>/` に整理しました。旧URLは新URLへ転送します。
- 施設の料金・営業時間・休館日・所在地・公式リンクは変更されることがあります。公開前・訪問前に公式情報を確認してください。
- 写真は各記事データのクレジット・出典・ライセンス表示を維持してください。素材の利用条件は元配布元のライセンスを優先します。
- フィードバック機能は既存のGoogle Apps Script設定を維持しています。URLを変更した場合は `common.js` 内の設定を確認してください。


## v20 ブランド統一更新
- ヘッダー／フッターの「余」アイコンを、ユーザー選定の街並みとオレンジの散歩道のシンボルに変更
- 英語表記を `Weekend no Yohaku` に統一
- favicon.ico、PNG各サイズ、Apple touch iconを追加
- ページごとのcanonicalとOGP情報を追加（現行GitHub Pages URLを維持）
- トップページにWebSite構造化データを追加
- GA4測定ID `G-C1P66RSFGY` と既存機能は維持
