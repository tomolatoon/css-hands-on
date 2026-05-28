# css-hands-on

CSS の基本概念を、Tailwind を使った「**動くデモ + そのマークアップ**」のペアで段階的に学べるハンズオン学習サイト。Astro 5 で構築。

```
   ▶ プレビュー(ライブ HTML)        |        HTML(同じマークアップ文字列)
   ┌─────────────────────────┐      ┌────────────────────────────────────┐
   │ [こんにちは]             │      │ <div class="bg-amber-100 p-4       │
   │                          │      │   rounded-md">                     │
   │                          │      │   こんにちは                       │
   │                          │      │ </div>                             │
   └─────────────────────────┘      └────────────────────────────────────┘
```

両ペインは **同じ文字列**(`DemoBlock` の `markup` prop)から生成されるため、コードと結果が構造的にズレません。

---

## カリキュラム

| #   | スラグ                                                             | タイトル                   | 概要                                                          |
| --- | ------------------------------------------------------------------ | -------------------------- | ------------------------------------------------------------- |
| 01  | [`01-tailwind-basics`](src/pages/lessons/01-tailwind-basics.astro) | Tailwind のはじめ方        | ユーティリティクラスは「1 つで 1 プロパティ」。積み重ねて使う |
| 02  | [`02-box-model`](src/pages/lessons/02-box-model.astro)             | ボックスモデル             | content / padding / border / margin と box-sizing             |
| 03  | [`03-display`](src/pages/lessons/03-display.astro)                 | display と整形コンテキスト | block / inline / inline-block の表示の違い                    |

カリキュラムは [`src/content/lessons.ts`](src/content/lessons.ts) の `LESSONS` 配列が Single Source of Truth。配列の順番がそのまま学習順、トップページ並びと前後ナビの両方に反映される。

---

## 開発環境のセットアップ

### Prerequisites

- [mise](https://mise.jdx.dev/)(Node と pnpm のバージョン管理)

`mise.toml` で Node 25.8.0 / pnpm 10.29.3 を pin しているので、mise が入っていれば自動でこれらが揃う。

### Setup

```bash
git clone <this-repo>
cd css-hands-on
mise install   # node と pnpm を mise.toml どおりに用意
pnpm install   # 依存関係をインストール
pnpm dev       # http://localhost:4321 で開発サーバ起動
```

### よく使うコマンド

| コマンド            | 用途                                           |
| ------------------- | ---------------------------------------------- |
| `pnpm dev`          | 開発サーバ起動(ホットリロードあり)             |
| `pnpm build`        | `dist/` に静的サイトを生成                     |
| `pnpm preview`      | ビルド結果をローカル配信                       |
| `pnpm astro:check`  | Astro / TypeScript の型チェック                |
| `pnpm typecheck`    | `tsc --noEmit` を含む厳しめチェック            |
| `pnpm format`       | Prettier で整形(Astro + Tailwind プラグイン付) |
| `pnpm format:check` | 整形差分のチェックのみ                         |

---

## ディレクトリ構成

```
src/
├─ content/
│  └─ lessons.ts            # カリキュラム配列(LESSONS)
├─ components/
│  ├─ DemoBlock.astro       # ★ プレビュー / コード並列表示の本体
│  ├─ LessonPanel.astro     # 🎯 / 🧪 / 📚 などの教育用カード
│  ├─ SiteHeader.astro
│  └─ variants.ts           # tv() による card / pill / button の variants
├─ layouts/
│  ├─ BaseLayout.astro      # サイト全体のシェル(global.css を import)
│  └─ LessonLayout.astro    # 各レッスンの共通ラッパー(前後ナビ含む)
├─ pages/
│  ├─ index.astro           # カリキュラム目次
│  └─ lessons/
│     ├─ 01-tailwind-basics.astro
│     ├─ 02-box-model.astro
│     └─ 03-display.astro
├─ styles/
│  └─ global.css            # Tailwind v4 entrypoint + @theme + @layer base
└─ lib/
   └─ cn.ts                 # clsx + tailwind-merge ラッパー
```

---

## 新しいレッスンを追加する

3 ステップで完結する設計。

### 1. `src/content/lessons.ts` に追記

```ts
export const LESSONS: Lesson[] = [
  // ...既存
  {
    slug: "04-flexbox",
    title: "Flexbox 入門",
    summary: "1 次元の並べ替えと、flex の 3 つの主要属性",
    chapter: "レイアウト",
  },
];
```

`chapter` は `"基礎" | "レイアウト" | "表現" | "モダン"` のいずれか。トップページがこれで自動グルーピングする。

### 2. `src/pages/lessons/04-flexbox.astro` を新規作成

既存のレッスン(例: [`03-display.astro`](src/pages/lessons/03-display.astro))をコピーして書き換えるのが早い。雛形は以下:

```astro
---
import LessonLayout from "@/layouts/LessonLayout.astro";
import LessonPanel from "@/components/LessonPanel.astro";
import DemoBlock from "@/components/DemoBlock.astro";
import { LESSONS } from "@/content/lessons";

const meta = LESSONS.find((l) => l.slug === "04-flexbox")!;
---

<LessonLayout
  slug={meta.slug}
  title={meta.title}
  summary={meta.summary}
  chapter={meta.chapter}
>
  <LessonPanel tone="note" title="🎯 このレッスンで分かること">
    <ul class="list-inside list-disc space-y-1 text-sm">
      <li>...</li>
    </ul>
  </LessonPanel>

  <h2 class="text-xl font-semibold">1. ...</h2>
  <p class="text-slate-700">...</p>

  <DemoBlock
    title="🖼️ Demo: ..."
    markup={`<div class="flex gap-2">
  <span class="bg-amber-200 px-3 py-1 rounded">A</span>
  <span class="bg-amber-200 px-3 py-1 rounded">B</span>
</div>`}
  />
</LessonLayout>
```

### 3. ローカルで確認 → コミット

```bash
pnpm astro:check   # 0 errors を確認
pnpm dev           # ブラウザで /lessons/04-flexbox を開いて確認
```

`LessonLayout` の前後ナビは `LESSONS` 配列の順序から自動生成されるので、リンク貼り替えは不要。

---

## 設計メモ(なぜそうなっているか)

このリポジトリには、過去のリファクタで意識的に選んだ方針が幾つかある。未来の自分が「なんでこうしたんだっけ?」とならないようにメモを残しておく。

### Tailwind-first / レッスンページに `<style>` ブロックを書かない

各デモは Tailwind ユーティリティクラスだけで組み立てる(`<style>` ブロックを使わない)。これは:

- **コードと結果のズレを構造的に防ぐ**：`DemoBlock` に渡す `markup` 文字列がそのままライブ HTML としても表示コードとしても使われる。1 つの文字列を 2 つの方法で出すだけなので、ズレようがない。
- **カスケード / 詳細度 / scoped CSS の挙動説明を省略できる**：各クラスが atomic に 1 プロパティを当てるので、CSS の「ぶつかり合いの勝敗」を初学者に解説する負担が消える。

`<style>` ブロックは `src/components/DemoBlock.astro` / `LessonPanel.astro` のような UI コンポーネント側にだけ残す(レッスンページからは撤去済)。

### `DemoBlock` の単一 `markup` prop

slot ベースではなく文字列 prop を採用。`<Fragment set:html={markup} />` でライブ HTML をレンダリングし、同じ文字列を `<pre><code>` で表示する。これで preview と code が同じソースから生成される。

### 表示するコードは CSS の名前付きカラー(`bg-amber-200` 等)を優先

`@theme` 内のカスタムカラーは oklch で定義しているが、デモコードに登場するクラス名は Tailwind デフォルトの palette(`bg-amber-200`, `text-slate-700`, …)を優先。学習者が「クラス名を読めば色が想像できる」読みやすさを大事にしている。

### `<code>` のインラインスタイル

`src/styles/global.css` の `@layer base` で `:not(pre) > code` に薄い灰色背景を当てている。`:not(pre)` で `DemoBlock` のダークなコードペイン内の `<pre><code>` を除外している。

---

## 技術スタック

- **[Astro 5](https://astro.build/)**：static output、ファイルベースルーティング、`set:html` で動的レンダリング
- **[Tailwind CSS v4](https://tailwindcss.com/)**：`@theme` トークン + `@layer base` で element デフォルト調整
- **[tailwind-variants](https://www.tailwind-variants.org/)**：`card` / `pill` / `button` の variants 定義(`src/components/variants.ts`)
- **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** + **clsx**：`cn()` ヘルパ(`src/lib/cn.ts`)
- **React 19**(Astro Island 経由でインタラクティブが必要になった時のため、現状は未使用)
- **TypeScript 5.9**(`astro/tsconfigs/strict` 継承)
- **Prettier**(prettier-plugin-astro + prettier-plugin-tailwindcss)
