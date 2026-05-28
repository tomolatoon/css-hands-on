import { tv } from "tailwind-variants";

/**
 * レッスンページ内で繰り返し使う「カード」のバリアント定義。
 * slots で「枠」「タイトル」「本文」のクラスを 1 箇所にまとめている。
 */
export const card = tv({
  slots: {
    root: "rounded-xl border border-brand-100 bg-white shadow-sm overflow-hidden dark:border-slate-700 dark:bg-slate-900",
    header:
      "flex items-center gap-2 border-b border-brand-100 px-4 py-2 text-sm font-semibold dark:border-slate-700",
    body: "p-4",
  },
  variants: {
    tone: {
      neutral: {
        root: "border-brand-100 dark:border-slate-700",
        header:
          "bg-brand-50 text-brand-700 dark:bg-slate-800 dark:text-brand-300",
      },
      demo: {
        root: "border-demo-emerald/30",
        header:
          "bg-demo-emerald/10 text-demo-emerald dark:bg-demo-emerald/15 dark:text-emerald-300",
      },
      code: {
        root: "border-slate-300 bg-slate-950 text-slate-50 dark:border-slate-700",
        header: "bg-slate-900 text-slate-200",
        body: "p-0",
      },
      note: {
        root: "border-demo-amber/40",
        header:
          "bg-demo-amber/15 text-demo-amber dark:bg-demo-amber/15 dark:text-amber-300",
      },
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

/**
 * 章番号やトピックを示す小さなラベル。
 */
export const pill = tv({
  base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
  variants: {
    tone: {
      brand:
        "bg-brand-100 text-brand-700 dark:bg-slate-800 dark:text-brand-300",
      demo: "bg-demo-emerald/15 text-demo-emerald dark:text-emerald-300",
      pink: "bg-demo-pink/15 text-demo-pink dark:text-pink-300",
      amber: "bg-demo-amber/20 text-demo-amber dark:text-amber-300",
    },
  },
  defaultVariants: {
    tone: "brand",
  },
});

/**
 * リンクボタン。
 */
export const button = tv({
  base: "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
  variants: {
    intent: {
      primary:
        "bg-brand-600 text-white hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400",
      ghost:
        "text-brand-700 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-slate-800",
    },
  },
  defaultVariants: { intent: "primary" },
});
