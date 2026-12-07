# 写真素材とライセンス

サイトに収録した写真はすべて外部ホットリンクではなく、`public/images/` にローカル保存しています。

## 御霊神社

- `goryo-enoden.jpg` / `.webp`
  - 原題: Kamakura-Goryo-Jinja 01.jpg
  - 作者: Pcs34560
  - ライセンス: Public Domain
  - 出典: Wikimedia Commons

- `goryo-crossing.jpg` / `.webp`
  - 原題: Goryou jinnja 001.jpg
  - 作者: Pcs34560
  - ライセンス: CC0 1.0
  - 出典: Wikimedia Commons

- `goryo-approach.jpg` / `.webp`
  - 原題: Goryou jinnja 003.jpg
  - 作者: Pcs34560
  - ライセンス: CC0 1.0
  - 出典: Wikimedia Commons

## 周辺スポット

- `hasedera.jpg` / `.webp`
  - 原題: Hase-dera Temple, Kamakura, Japan (14645090803).jpg
  - 作者: Mustang Joe / Joe deSousa
  - ライセンス: CC0 1.0
  - 出典: Wikimedia Commons

- `daibutsu.jpg` / `.webp`
  - 原題: Kamakura-buddha-2.jpg
  - 作者: Thyes
  - ライセンス: Public Domain
  - 出典: Wikimedia Commons

- `yuigahama.jpg` / `.webp`
  - 原題: Kamakura Yuigahama beach during winter with strong wind (58597).jpg
  - 作者: Syced
  - ライセンス: CC0 1.0
  - 出典: Wikimedia Commons

## 加工内容

Web配信用に縮小・WebP変換・トリミングを行っています。`og-goryo.jpg` は `goryo-enoden.jpg` から1200×630にトリミングしたOG画像です。

## 周辺スポット個別ガイド

新規の `public/images/nearby/*.webp` は、各スポットに対応する鎌倉市観光協会の施設ページの掲載写真を縮小・WebP変換したものです。ページと写真の対応、出典へのリンク、各言語のキャプションは `src/data/nearby.json` に記録しています。長谷寺・高徳院・由比ヶ浜海岸のガイドには、上記の既存写真を使用しています。

## 江ノ電の海岸散策

稲村ガ崎・七里ヶ浜・腰越・龍口寺の写真は鎌倉市観光協会、片瀬と江の島の写真は藤沢市観光公式ホームページの各施設ページに対応します。写真出典と地点ごとのキャプションは `src/data/enoden-coast.json` に記録しています。

`*-detail.webp` は各施設の掲載ページに対応する追加写真です。画像の説明文は `src/data/nearby-gallery.ts` に記録しています。
