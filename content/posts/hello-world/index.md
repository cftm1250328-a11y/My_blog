---
title: はじめての記事（記事の書き方ガイド）
date: 2026-11-04
description: このブログでの記事の書き方と、画像の入れ方をまとめたサンプル記事です。
category: tech
tags: [nextjs, tips]
---

このブログの記事は Markdown で書きます。この記事自体が書き方のサンプルです。

## 記事を作る

`content/posts/` の中に記事用のフォルダを作り、`index.md` を置きます。フォルダ名がそのまま URL になります（例: `content/posts/hello-world/` → `/posts/hello-world`）。

フォルダ名は **半角英小文字・数字・ハイフン** だけにしてください。

ファイルの先頭には、次のような情報（frontmatter）を書きます。

```yaml
---
title: 記事のタイトル
date: 2026-11-04
description: 一覧に表示される短い説明（省略可）
category: tech
tags: [nextjs, tips]
draft: true # 書きかけの場合。本番ビルドでは表示されません（省略可）
---
```

`category` と `tags` には `lib/site.ts` に登録した slug を書きます。

## 画像を入れる

画像は記事フォルダの中の `images/` に置き、相対パスで参照します。

```
content/posts/hello-world/
├── index.md
└── images/
    └── sample.png
```

```markdown
![画像の説明](images/sample.png)
```

![サンプル画像のグラデーション](images/sample.png)

VS Code なら、画像をコピーして `index.md` に **貼り付け（Ctrl+V）** または **ドラッグ＆ドロップ** すると、`images/` に自動で保存されてリンクも挿入されます。

- 対応形式: PNG / JPEG / GIF / WebP / AVIF
- 画像は自動で最適化され、画面幅に合わせたサイズで配信されます
- 見つからない画像を書くとビルドがエラーになるので、リンク切れに気づけます
- `https://` で始まる外部画像もそのまま使えます

## そのほかの書き方

表やチェックリストなど、GitHub と同じ記法（GFM）が使えます。

| 記法 | 例 |
| --- | --- |
| 太字 | **太字** |
| リンク | [ホームへ](/) |

- [x] 記事を書く
- [ ] 画像を入れる
