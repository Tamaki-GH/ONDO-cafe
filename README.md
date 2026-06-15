# ONDO（온도）— 渋谷カフェ 公式HP

2026年7月1日 渋谷オープンの韓国風カフェ「**온도 / ONDO**（仮名）」の公式サイトです。
ビルド不要の静的サイト（HTML / CSS / JS）。`index.html` をブラウザで開くだけで動きます。

## ファイル構成
```
aaHP/
├── index.html        # 1ページ構成（各セクションへアンカー）
├── css/style.css     # 全スタイル（配色はファイル冒頭の :root 変数で一元管理）
├── js/main.js        # ナビ開閉 / スクロールフェード / フォーム検証
└── assets/img/       # 画像（差し替え用。現状はCSSプレースホルダ）
```

## ローカルで確認する
ダブルクリックで `index.html` を開けばOK。地図iframe等も含めて確認したい場合はローカルサーバー推奨：

```bash
cd aaHP
python3 -m http.server 8000
# → ブラウザで http://localhost:8000
```

## 配色（変更方法）
`css/style.css` 冒頭の `:root` 内の変数を書き換えるだけで全体に反映されます。

| 変数 | 用途 | 既定値 |
|------|------|--------|
| `--bg` | 背景（オフホワイト） | `#FBF8F3` |
| `--beige` / `--beige-deep` | ベージュ | `#E7DBC9` / `#C9B79C` |
| `--brown` / `--ink` | 見出し / 本文 | `#6B5746` / `#3A2E25` |
| `--accent` | アクセント（深いグリーン） | `#3E5A47` |

> 淡いブルーをアクセントにしたい場合は `--accent` を例: `#7C99B5` 等に変更してください。

## 予約フォームを実際に送信できるようにする（Formspree連携）
現状はデモ動作（送信すると画面上で「受付完了」表示）です。実メール受信するには外部サービスに接続します。

1. [Formspree](https://formspree.io/) 等でフォームを作成し、エンドポイントURLを取得
2. `index.html` の予約フォーム `action` を差し替え：
   ```html
   <form id="reserveForm" action="https://formspree.io/f/あなたのID" method="POST" ...>
   ```
3. `REPLACE_ME` を含まないURLにすると、`js/main.js` のデモ分岐を自動的に外れ、通常のPOST送信になります。

> Google フォーム連携や Netlify Forms 等を使う場合も同様に `action`（必要に応じ `method`）を差し替えてください。

## 写真の差し替え
現状は CSS のグラデーションでプレースホルダ表示しています。
- **ヒーロー背景**: 外観写真 `assets/img/exterior.jpg` を、ベージュ背景に「ぼかし＋右からフェード」で溶け込ませて表示中（`.hero__bg`）。差し替えは同名 `exterior.jpg` で上書き。効き具合は `css/style.css` の `.hero__bg`（`opacity`・`filter: blur()`・`mask-image`）と `.hero__overlay` のベージュ霞で調整
- **コンセプト店内写真**: `assets/img/concept.jpg` に実店内写真を配置済み（横長 3:2 で表示）。別の写真へ差し替える場合は同名 `concept.jpg` で上書きするだけ（コード変更不要）。比率を変えたい場合は `css/style.css` の `.concept__img` の `aspect-ratio` を調整。万一ファイルが無い場合はイラスト `concept.svg` に自動フォールバック
- **メニュー写真**: メニューは項目ごとに開閉（アコーディオン）し、開くと写真＋説明が表示されます。各 `.media-placeholder--menu` の `<div>` を `<img src="assets/img/menu-xxx.jpg" alt="...">` に置換

無料素材の候補（韓国カフェ系の雰囲気）: [Unsplash](https://unsplash.com/s/photos/korean-cafe) / [Pexels](https://www.pexels.com/search/cafe/)

## 差し替えチェックリスト
HTML / CSS 内に `★` コメントで該当箇所を明記しています。

- [ ] 店名・ロゴ（ONDO → 正式名）… `index.html` `<title>`・`.logo`・フッター
- [ ] キャッチコピー・コンセプト文 … ヒーロー / コンセプトセクション
- [ ] メニュー内容・価格・アレルゲン表記
- [ ] 住所・営業時間・電話・SNS URL … Access セクション
- [ ] Google Maps の埋め込みURL（`.access__map` の iframe `src`）
- [ ] 予約フォームの `action`（外部サービスのエンドポイント）
- [ ] `assets/img/` の実写真

## アクセシビリティ / 対応
- レスポンシブ（モバイルファースト）。ブレークポイント 768px でハンバーガーメニュー化
- `prefers-reduced-motion` 対応（アニメーションを抑えたいユーザーに配慮）
- 主要ブラウザ最新版を想定
