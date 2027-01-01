---
title: 記事のタイトル
tags: [タグ1, タグ2]
memo: |
  ひとことメモ。題名の下に小さく出ます。
  いらないときは memo の行ごと消してください。
---

ここに本文を書きます。空行を入れると段落が分かれます。

## 見出し

- 箇条書き
- 箇条書き

**太字**、[リンク](https://example.com)、`コード` も使えます。

> 引用はこう書きます。

画像は assets フォルダに置いて、次のように書きます(先頭と末尾の ` は外す)。

`![画像の説明](/assets/photo.jpg)`


カード型のリンクは次のように書きます(前後に空行を入れる。text と image は省略可)。

{% include card.html url="https://example.com/" title="リンク先のタイトル" text="説明文" image="/assets/photo.jpg" %}
