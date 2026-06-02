export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  chapter: "基礎" | "レイアウト" | "表現" | "モダン" | "ネタ";
};

/**
 * カリキュラム本体。トップページと各レッスンの前後ナビが参照する。
 * 配列の順番がそのまま学習順になる。
 */
export const LESSONS: Lesson[] = [
  {
    slug: "basics/tailwind-basics",
    title: "Tailwind のはじめ方",
    summary: "ユーティリティクラスは「1 つで 1 プロパティ」。積み重ねて使う",
    chapter: "基礎",
  },
  {
    slug: "basics/box-model",
    title: "ボックスモデル",
    summary: "content / padding / border / margin と box-sizing",
    chapter: "基礎",
  },
  {
    slug: "basics/display",
    title: "display と整形コンテキスト",
    summary: "block / inline / inline-block の表示の違い",
    chapter: "基礎",
  },
  {
    slug: "basics/positioning",
    title: "Positioning (配置)",
    summary: "relative, absolute, fixed, sticky で箱を自由自在に動かす",
    chapter: "基礎",
  },
  {
    slug: "basics/stacking-context",
    title: "z-index と重ね合わせコンテキスト",
    summary: "なぜ z-index が効かないのか？鬼門のレイヤー構造を理解する",
    chapter: "基礎",
  },
  {
    slug: "basics/typography",
    title: "タイポグラフィ",
    summary: "文字サイズ・太さ・行間・字間・色・揃えを Tailwind で自在に操る",
    chapter: "基礎",
  },
  {
    slug: "basics/colors-and-backgrounds",
    title: "色と背景",
    summary: "bg-*, text-*, グラデーション、透明度付きカラー記法を習得する",
    chapter: "基礎",
  },
  {
    slug: "basics/borders-and-shadows",
    title: "枠線・角丸・影",
    summary: "border / rounded / shadow / ring でカードらしい見た目を作る",
    chapter: "基礎",
  },
  {
    slug: "layout/flexbox",
    title: "Flexbox の基本",
    summary: "justify-*, items-*, gap による最強の1次元レイアウト",
    chapter: "レイアウト",
  },
  {
    slug: "layout/flex-items",
    title: "Flex アイテムの応用",
    summary: "flex-1, shrink-0, flex-wrap でレスポンシブに対応する",
    chapter: "レイアウト",
  },
  {
    slug: "layout/css-grid",
    title: "CSS Grid (2次元レイアウト)",
    summary: "複雑なレイアウトも grid-cols-* でシンプルに解決",
    chapter: "レイアウト",
  },
  {
    slug: "expression/hover-and-transition",
    title: "トランジションとバリアント",
    summary:
      "hover: / focus: / active: などの状態バリアントと transition-* で滑らかなインタラクションを作る",
    chapter: "表現",
  },
  {
    slug: "expression/transform",
    title: "トランスフォーム",
    summary: "scale / rotate / translate で要素を変形させる",
    chapter: "表現",
  },
  {
    slug: "expression/animation",
    title: "プリセットアニメーション",
    summary:
      "animate-spin / pulse / bounce / ping でローディングや通知を表現する",
    chapter: "表現",
  },
  {
    slug: "modern/responsive",
    title: "レスポンシブ（ブレークポイント）",
    summary: "sm: / md: / lg: のモバイルファースト思想で画面幅に対応する",
    chapter: "モダン",
  },
  {
    slug: "modern/dark-mode",
    title: "ダークモード",
    summary: "dark: バリアントでライト／ダークの両テーマに対応する",
    chapter: "モダン",
  },
  {
    slug: "modern/container-queries",
    title: "コンテナクエリ",
    summary: "画面幅ではなくコンテナ幅でレイアウトを変える @container の使い方",
    chapter: "モダン",
  },
  {
    slug: "modern/has-selector",
    title: ":has() セレクタ",
    summary: "has-[]: で子要素の状態を親に伝播し、JS なしで UI を動かす",
    chapter: "モダン",
  },
  {
    slug: "fun/css-mastery-1",
    title: "「CSS完全に理解した」を作る・その1",
    summary:
      "ネタTシャツを再現。固定幅 × white-space × overflow で文字を箱からはみ出させる",
    chapter: "ネタ",
  },
  {
    slug: "fun/css-mastery-2",
    title: "「CSS完全に理解した」を作る・その2",
    summary:
      "position / 負の margin / transform でフローを無視させ、はみ出しを量産する",
    chapter: "ネタ",
  },
];

export function getLesson(slug: string): Lesson {
  const lesson = LESSONS.find((l) => l.slug === slug);
  if (!lesson) throw new Error(`Lesson not found: ${slug}`);
  return lesson;
}

function getLessonIndex(slug: string): number {
  return LESSONS.findIndex((l) => l.slug === slug);
}

export function getNeighbors(slug: string): { prev?: Lesson; next?: Lesson } {
  const i = getLessonIndex(slug);
  if (i < 0) return {};
  return {
    prev: i > 0 ? LESSONS[i - 1] : undefined,
    next: i < LESSONS.length - 1 ? LESSONS[i + 1] : undefined,
  };
}
