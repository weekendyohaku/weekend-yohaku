# 週末の余白 v6 — 検索ページネーション・トップページ修正版

## 今回の修正
- スポット検索は1ページにつき最大10件だけ表示します。11件目以降は「次へ」で次ページへ進みます。
- ページ切替時に表示件数（例：1〜10件 / 全50件）とページ番号を表示します。
- 検索条件を変更・リセットすると1ページ目に戻ります。
- トップページ最下部の「次の週末に、小さな楽しみを。」CTAセクションを削除しました。
- お問い合わせリンク・お問い合わせページは設けない構成です。
- CSS/JavaScriptの読み込みURLに v=6 を付け、ブラウザーの古いキャッシュが残りにくいようにしました。

## GitHub Pagesへの反映手順（重要）
今回のサイトが修正されていない原因は、公開中のページに旧版の内容が残っていることです。ZIPをダウンロードしただけでは公開サイトは更新されません。次の手順でリポジトリのファイルを置き換えてください。

1. ZIPを展開します。
2. 展開した中身（フォルダごとではなく中のファイル）をGitHubリポジトリ `weekend-yohaku` の一番上の階層にアップロードします。
3. `index.html`、`app.js`、`style.css` を必ず置き換えます。`data` フォルダ内の `spots.json` と `articles.json` も同じ構成で配置します。
4. GitHub上に古い `contact.html` が残っている場合は削除してください。今回のフッターにはお問い合わせリンクはありません。
5. Commit changesを実行し、GitHub Pagesの更新完了後にブラウザーで強制再読み込み（Windows: Ctrl+F5）してください。

## 確認方法
- スポット検索で全件表示にしたとき、50件のデータなら最初のページに10件、表示件数に「1〜10件 / 全50件（1 / 5ページ）」と表示されます。
- 「次へ」を押すと11〜20件目に切り替わります。
- トップページを一番下までスクロールしても「次の週末に、小さな楽しみを。」のセクションは表示されません。
- フッターにお問い合わせリンクは表示されません。

## 補足
- 施設データは `data/spots.json` を使用します。検索条件を指定した場合、該当件数を基準に10件ずつ表示します。
- 地図表示は一覧のページネーションとは別に、検索条件に一致する施設のピンを表示します。
- 外部サービス（Google Fonts、Leaflet、OpenStreetMap）を利用します。


## 施設データ更新（v7）
- カテゴリーを5分類（歴史・郷土／美術・文化／科学・技術／自然・環境／産業・暮らし）に整理しました。
- 50施設に地図用の概略緯度・経度を追加しました。
- 座標は概略位置のため、公開前に公式アクセスマップと照合してください。
- 旧genreはsubgenreとして保持しています。


## 記事追加版 v13（2026-12-23）
- 公開記事を合計10本に拡充（既存3本＋新規7本）。
- 交通きっぷ比較・個別ガイド、日本橋の文化散歩、雨の日のお出かけ、予算計画の記事を追加。
- 記事本文は独自執筆。施設・交通情報は公式情報を参照し、各記事末尾に参照リンクを掲載。
- 料金等の変動情報は記事内に確認日を明記し、公開後も定期的な更新が必要。


## v15 update
- Unified journal categories into five pillars.
- Replaced emoji covers with original locally stored illustrations and a CC0 Wikimedia Commons photo for the Currency Museum story.
- Added article hero images, inline images, image credits, key points and table of contents.
- Images generated for this site are labeled as illustrations, not documentary photographs.
