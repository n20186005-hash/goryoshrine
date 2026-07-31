# 御霊神社・坂ノ下 参拝案内サイト

鎌倉市坂ノ下の御霊神社を紹介する、日本語・単ページの観光案内サイトです。歴史、参拝マナー、詳細交通、周辺グルメ、周辺スポット、半日散策モデルコースを収録しています。

## 技術構成

- Astro 7.1.6（静的出力）
- Tailwind CSS 4.3.3 + `@tailwindcss/vite`
- TypeScript 6.0.3（strict）
- pnpm 11.18.0
- Wrangler 4.115.0
- Cloudflare Workers Static Assets
- GA4 `G-HXM22WWPKP`
- データベース、ログイン、CMSなし

## ローカル起動

Node.js 22.13.0 以上を使用してください。

```bash
corepack enable
corepack prepare pnpm@11.18.0 --activate
pnpm install
cp .env.example .env
pnpm dev
```

通常は `http://localhost:4321` で確認できます。

## 本番URLの設定

canonical URL とOG画像には、既定で `https://goryoshrine.com` が使用されます。別環境では次の値を上書きできます。

```bash
PUBLIC_SITE_URL=https://goryoshrine.com
```

これにより canonical URL とOG画像の絶対URLが生成されます。

## Cloudflare Workersへデプロイ

初回のみCloudflareへログインします。

```bash
pnpm wrangler login
```

Worker名は `wrangler.jsonc` の `name` で変更できます。その後、次の一行でビルドとデプロイを行います。

```bash
pnpm deploy
```

このサイトは完全静的なため、Astro Cloudflare Adapterは不要です。Astroが生成する `dist/` をCloudflare Workers Static Assetsとして配信します。カスタム404は `src/pages/404.astro` と `not_found_handling: "404-page"` で設定済みです。

## 主な編集箇所

- ページ本文・配列データ: `src/pages/index.astro`
- 色、書体、紙の質感: `src/styles/global.css`
- Worker名・互換日: `wrangler.jsonc`
- 画像: `public/images/`
- 写真出典: `PHOTO-LICENSES.md`

## 公開前チェック

1. `PUBLIC_SITE_URL` が本番ドメインになっていることを確認
2. `wrangler.jsonc` の Worker名を必要に応じて変更
3. 神社、店舗、交通の最新情報を再確認
4. GA4プロパティでリアルタイム計測を確認
5. Cloudflare Dashboardでカスタムドメインを接続
6. ドメイン決定後、`public/robots.txt` にSitemap行を追加（サイトマップを導入する場合）

## 情報上の注意

神社境内は撮影禁止です。サイト内の御霊神社写真は、Public Domain／CC0として公開された過去の写真素材をローカル保存して使用しています。訪問時は現地の掲示と係員の案内を優先してください。
