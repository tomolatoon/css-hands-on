export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  chapter: "基礎" | "レイアウト" | "表現" | "モダン";
};

/**
 * カリキュラム本体。トップページと各レッスンの前後ナビが参照する。
 * 配列の順番がそのまま学習順になる。
 */
export const LESSONS: Lesson[] = [
  {
    slug: "01-tailwind-basics",
    title: "Tailwind のはじめ方",
    summary: "ユーティリティクラスは「1 つで 1 プロパティ」。積み重ねて使う",
    chapter: "基礎",
  },
  {
    slug: "02-box-model",
    title: "ボックスモデル",
    summary: "content / padding / border / margin と box-sizing",
    chapter: "基礎",
  },
  {
    slug: "03-display",
    title: "display と整形コンテキスト",
    summary: "block / inline / inline-block の表示の違い",
    chapter: "基礎",
  },
];

export function getLessonIndex(slug: string): number {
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
