# Lingoal — オンライン英会話スクール LP（架空／ポートフォリオ用）

架空のオンライン英会話サービス「Lingoal」のランディングページです。
実案件で求められる要素（ファーストビュー・課題提起・特長・受講の流れ・料金表・お客様の声・FAQ・お問い合わせフォーム）を1枚に収め、
**HTML / CSS / バニラJavaScript のみ**で構築しました。

🔗 **デモ:** https://yosi0508.github.io/lp-lingoal/

---

## このページで示していること

| 項目 | 内容 |
|---|---|
| レスポンシブ | モバイルファースト設計。ブレークポイント 760 / 800 / 860 / 900px |
| セマンティックHTML | `header` `main` `section` `article` `figure` `details` を用途どおりに使用 |
| CSS設計 | カスタムプロパティで配色・余白・影・イージングを一元管理。`clamp()` による流動タイポグラフィ |
| JavaScript | 外部ライブラリ非依存。約150行。`IntersectionObserver` / `requestAnimationFrame` を使用 |
| アクセシビリティ | スキップリンク、`aria-expanded` / `aria-invalid` / `role="alert"`、フォーカスリング、`prefers-reduced-motion` 対応 |
| フォーム | クライアントサイドバリデーション（未入力・メール形式・同意チェック）。エラーは項目ごとに表示 |
| 画像 | 写真素材を使わず **すべてインラインSVGとCSSグラデーションで描画**。権利関係のリスクがなく、表示も高速 |
| SEO / OGP | `description` / OGP / Twitter Card / JSON-LD（EducationalOrganization）を設定 |

---

## 実装のポイント

**1. 画像ゼロで作る**
ヒーローのイラスト、アイコン、チェックマーク、アバターはすべてSVGまたはCSSで描画しています。
バイナリ素材が1つもないため、リポジトリが軽く、ライセンスの心配もありません。
チェックマークは `clip-path` の多角形で作っており、アイコンフォントも読み込んでいません。

**2. スクロール処理を軽くする**
スクロールイベントは `requestAnimationFrame` でスロットリングし、`{ passive: true }` を付けています。
フェードインは `IntersectionObserver` で、表示済みの要素は `unobserve` して監視を外します。

**3. 動きを止められるようにする**
`prefers-reduced-motion: reduce` を設定している環境では、アニメーションとスムーススクロールを無効化します。
JS側でも同じ設定を読み、`scrollIntoView` の挙動を切り替えています。

**4. フォームは「入力しながら直せる」形に**
初回は `blur` で検証し、一度エラーになった項目だけ `input` で再検証します。
最初から赤字を出さず、直したことがすぐ分かる挙動にしています。
送信時は最初のエラー項目にフォーカスを移します。

---

## ファイル構成

```
lp-lingoal/
├── index.html        マークアップ
├── css/
│   └── style.css     スタイル（セクションごとに番号付きでコメント）
├── js/
│   └── main.js       ナビ開閉・スクロール演出・フォーム検証
└── README.md
```

## 動作確認

ビルド不要です。`index.html` をブラウザで開くだけで動きます。

```bash
git clone https://github.com/yosi0508/lp-lingoal.git
cd lp-lingoal
open index.html          # macOS
# または簡易サーバーで
python3 -m http.server 8000
```

確認済み: Chrome / Safari / Firefox の最新版、iOS Safari、Android Chrome

---

## ご注意

本サイトはポートフォリオ用に制作した**架空のサービス**のデモページです。
掲載しているサービス名・料金・受講生の声・数値はすべて創作であり、実在の企業・サービスとは関係ありません。

制作: yosi0508
