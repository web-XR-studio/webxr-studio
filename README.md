# WEB-XR.studio

株式会社 WEB-XR.studio のコーポレートサイト。Web制作・システム開発・アプリ開発・AIソリューションを紹介する日本語のサイトです。

- **公開サイト** — 私たちについて / 会社案内 / サービス / お客様事例 / よくある質問 / お問い合わせ の6ページ（トップページは各ページの概要）
- **見た目** — 白・黒・淡いグレーの面を斜めに切り分け、黄色の斜線をアクセントにしたモノトーンのデザイン。ヘッダーは画面の上端に固定され、スクロールしても常に見えます
- **動きの演出** — 最初の画面が順に組み上がる演出、スクロールで見出しとカードが現れる演出、ページ切り替えの斜めの帯、ボタンやカードのホバー
- **管理ダッシュボード** — すべてのコンテンツを追加・編集・削除できるパスワード保護の管理画面（`/admin`）

## 技術スタック

| 項目                  | 採用技術                                                                         |
| --------------------- | -------------------------------------------------------------------------------- |
| フレームワーク        | Next.js 16（App Router）+ TypeScript                                             |
| スタイリング          | Tailwind CSS v4、英字は Barlow Condensed                                         |
| データベース          | Neon Postgres + `pgvector`                                                       |
| ORM                   | Drizzle ORM                                                                      |
| 認証                  | パスワード + JWT（`jose`）を httpOnly Cookie に保存、Proxy で保護                |
| 埋め込み（Embedding） | `@xenova/transformers`（`all-MiniLM-L6-v2`、384次元、ローカル生成・追加API不要） |
| アイコン              | Lucide（`lucide-react`）                                                         |
| 写真                  | 自社の写真・生成した人物の写真・Unsplash の写真（下記クレジット）                |

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数

`.env.example` をコピーして `.env.local` を作成し、値を入力します。

```bash
cp .env.example .env.local
```

| 変数             | 説明                                                           |
| ---------------- | -------------------------------------------------------------- |
| `DATABASE_URL`   | Neon のプール接続文字列（ダッシュボード → Connection Details） |
| `ADMIN_PASSWORD` | 管理画面のログインパスワード                                   |
| `AUTH_SECRET`    | セッションJWTの署名鍵（`openssl rand -base64 32` で生成）      |

画像とお問い合わせの添付は Cloudinary に保存するため、以下も設定します。未設定の場合、画像のアップロードはできません。

| 変数                                                                     | 説明                                                                   |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Cloudinary のダッシュボードで確認できます                              |
| `SLACK_WEBHOOK_URL`                                                      | （任意）お問い合わせを Slack に流します。未設定なら通知しないだけです  |
| `NEXT_PUBLIC_SITE_URL`                                                   | Slack 通知内の「管理画面で開く」リンク先。**公開前に実際のドメインへ** |

### 3. データベースの準備

`pgvector` 拡張の有効化とスキーマの適用、初期データ（プレースホルダー）の投入、RAGインデックスの構築を行います。

```bash
npm run setup
```

これは以下と同じです。

```bash
npm run db:migrate   # pgvector 有効化 + スキーマ push
npm run db:seed      # プレースホルダー投入 + RAGインデックス構築
```

> **メモ:** 初回の `db:seed` の実行時に、埋め込みモデル（約90MB）がローカルにダウンロードされます。以降はキャッシュから読み込まれ、外部APIコストは発生しません。

### 4. 開発サーバー起動

```bash
npm run dev
```

- 公開サイト: http://localhost:3000
- 管理画面: http://localhost:3000/admin （`ADMIN_PASSWORD` でログイン）

## 主なスクリプト

| コマンド                          | 内容                          |
| --------------------------------- | ----------------------------- |
| `npm run dev`                     | 開発サーバー                  |
| `npm run build` / `npm run start` | 本番ビルド / 起動             |
| `npm run typecheck`               | 型チェック                    |
| `npm run db:migrate`              | pgvector有効化 + スキーマ適用 |
| `npm run db:seed`                 | 初期データ投入 + RAG構築      |
| `npm run db:studio`               | Drizzle Studio（DB GUI）      |
| `npm run setup`                   | migrate + seed をまとめて実行 |

## 使い方

### コンテンツの編集

管理画面（`/admin`）の左メニューから各セクションを選び、項目を追加・編集・削除できます。保存すると公開サイトのキャッシュが破棄され、次のアクセスから新しい内容になります。検索用のインデックス（RAG）も保存時に自動で更新されます。

> **メモ:** 以前は接続を張ったまま更新を待つ方式（SSE）でしたが、待っている間もサーバーの実行時間として課金され続けるため取りやめました。お問い合わせの新着は、管理画面を開いている間だけ30秒ごとに確認します。

### お問い合わせ

公開サイトの「お問い合わせ」フォームから届いた内容は `/admin/contacts` に一覧表示され、対応済みマークや削除ができます。複数選択してまとめて削除することもできます。Slack の Webhook を設定しておくと、届いた内容がそのまま Slack にも流れます。

### 配色

配色は白を基調にした1種類だけです（ダークモードはありません）。白地に黒の面と淡いグレーの斜めの面を置き、見出しの前の斜線とヒーローの細い線だけを黄色にします。ヒーローの大きなロゴマークは白と黒の面にまたがるので、中を白・縁を黒にして、どちらの面の上でも形が見えるようにしています（`.hero-mark`）。

色は `src/app/globals.css` の `.site` のトークン（`--ink` / `--slant` / `--stage` / `--mark` …）で決まります。`.site` は公開サイトのレイアウトの外枠に付くクラスなので、管理画面の配色には影響しません。

### 動きの演出

動きは CSS が中心で、追加のライブラリは使いません。定義は `src/app/globals.css` 末尾の「Motion」にまとめています。

- **最初の画面**（`components/sections/Hero.tsx`）— 読み込み時に、黒い面が上から開き、黄色の線が斜めに降り、白地に黒い縁のロゴマークが部品ごと（左下の矢印・XR・右上の矢印）に順に現れ、最後に見出しとヘッダーが入ります。ページを下へ送ると、マークの部品が別々の量だけずれます（スクロール連動。対応していないブラウザでは止まったまま）
- **ヘッダー**（`components/layout/Header.tsx`）— 画面の上端に固定。最上部では背景を持たずページに重なり（トップページのナビは黒い面の上なので白）、少しでも下へ送ると地の色の帯が上から降りてきて高さが詰まり、ナビが黒になります。ページ内リンクの着地点は、この帯に隠れないよう下げています（`scroll-padding-top`）。狭い画面の三本線は、メニューを開くと白くなって2本目・3本目が右へずれ、そのまま閉じるボタンになります
- **下層ページの見出し帯**（`components/layout/PageHero.tsx`）— 黒い帯が左から滑り込み、文字と写真が続きます
- **スクロールで現れる演出** — `data-reveal` を付けた範囲が画面の上から約7割の位置まで来ると、`components/motion/RevealObserver.tsx` が `data-shown` を付け、中の要素が現れます（一度だけ）。`rv-mark`（黄色の斜線）・`rv-en`（英字）は左から、`rv-title` / `rv-text` は少し下から、`rv-up` はカードなどを大きく下から、`rv-side` は右から。`rv-cover` は白い覆いが右へ抜けて中身を見せます。見出しの背後の斜めの面は上から開きます。リストの時間差は `lib/motion.ts` の `stagger()` で付けます。`Section` コンポーネントはそれ自体が現れる範囲で、見出しも自動で動きます
- **ページ切り替え**（`components/motion/PageTransition.tsx`）— サイト内の別ページへのリンクを押すと、斜めの帯3本が画面を覆い、次のページを出してから右へ抜けます。同じページ内の移動・新しいタブ・外部リンクでは出ません
- **背景の線**（`components/motion/DriftLines.tsx`）— 斜めの細い線が背景をゆっくり行き来します。各セクションの下に敷くので、白い余白にだけ見えます
- **ホバー** — 黒いボタンは左下から円が広がって白黒が反転し、矢印が右へ動きます（`.btn-fill`）。カードは写真が少し拡大し、矢印が右へ動きます。ナビは文字の下に線が伸びます
- **取引先の帯**（`components/sections/Clients.tsx`）— 事例に登録された会社名を、文字のロゴとして3列のマスに並べます（最大12社）。会社名の入った事例が無ければ表示しません
- **動きを減らす設定** — OS の「視差効果を減らす / アニメーションを減らす」設定では、すべて最後の状態で表示し、ページ切り替えの帯も出しません。JavaScript が動かない環境でも、隠れたままになる要素はありません

## アーキテクチャ

```
src/
  app/
    (site)/              公開サイト（レイアウト + トップページ）
    admin/               管理画面（login / dashboard / [section] / contacts）
    api/
      auth/              ログイン・ログアウト
      admin/             コンテンツCRUD（Proxyで保護）
      contact/           お問い合わせ送信
  assets/photos/         写真の帯・サービス・開発の流れ・選ばれる理由・よくある質問の写真
  components/            UI / sections / layout / admin / brand / motion（スクロールの演出・ページ切り替え・背景の線）
  db/                    Drizzle schema・接続・migrate・seed
  lib/                   auth / content / embeddings / rag / sections / slack / motion
  proxy.ts               管理エリアの認証ガード（Next.js 16 の Proxy）
public/                  会社案内・沿革・下層ページの見出しなどの写真
docs/image-prompts.md    人物の写真を生成したプロンプト
scripts/                 画像の移行（Cloudinary）
```

## デプロイ

Vercel などにデプロイする場合は、上記の環境変数を設定してください。`@xenova/transformers` は Node.js ランタイムで動作するため、埋め込みを扱う API ルート（`/api/admin/*`）は Node ランタイムで実行されます（各ルートで `runtime = "nodejs"` を指定済み）。

## 画像のクレジット

### 生成した人物の写真

次の写真は ChatGPT（画像生成）で作成しました。写っているのは実在しない人物です。社員紹介やお客様の声には使わず、場面を伝えるイメージ写真としてだけ使っています。プロンプトは [docs/image-prompts.md](docs/image-prompts.md) にあります。

| ファイル                                             | 用途                                   |
| ---------------------------------------------------- | -------------------------------------- |
| `src/assets/photos/service-*.webp`（4枚）            | サービス（Web制作・システム・アプリ・AI） |
| `src/assets/photos/process-*.webp`（6枚）            | 開発の流れ                             |
| `src/assets/photos/strengths-team.webp`              | 選ばれる理由                           |
| `src/assets/photos/faq-support.webp`                 | よくある質問（トップページ）           |
| `public/about/fv-case-study.webp`                    | お客様事例の見出し                     |
| `public/about/fv-reception.webp`                     | お問い合わせの見出し                   |

### Unsplash の写真

[Unsplash License](https://unsplash.com/license)（商用利用可・クレジット表記は任意）です。

| ファイル                             | 用途     | 撮影者     | 出典                                                                                                                       |
| ------------------------------------ | -------- | ---------- | -------------------------------------------------------------------------------------------------------------------------- |
| `src/assets/photos/tokyo-day.webp`   | 写真の帯 | Jaison Lin | [Unsplash](https://unsplash.com/photos/aerial-photography-of-red-tower-surrounded-by-buildings-during-daytime-2WHTac8jVA8) |
