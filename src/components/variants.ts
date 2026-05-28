import { tv } from "tailwind-variants";

/**
 * レッスンページ内で繰り返し使う「カード」のバリアント定義。
 * slots で「枠」「タイトル」「本文」のクラスを 1 箇所にまとめている。
 */
export const card = tv({
  slots: {
    root: "rounded-xl border border-brand-100 bg-white shadow-sm overflow-hidden",
    header:
      "flex items-center gap-2 border-b border-brand-100 px-4 py-2 text-sm font-semibold",
    body: "p-4",
  },
  variants: {
    tone: {
      neutral: {
        root: "border-brand-100",
        header: "bg-brand-50 text-brand-700",
      },
      demo: {
        root: "border-demo-emerald/30",
        header: "bg-demo-emerald/10 text-demo-emerald",
      },
      code: {
        root: "border-slate-300 bg-slate-950 text-slate-50",
        header: "bg-slate-900 text-slate-200",
        body: "p-0",
      },
      note: {
        root: "border-demo-amber/40",
        header: "bg-demo-amber/15 text-demo-amber",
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
      brand: "bg-brand-100 text-brand-700",
      demo: "bg-demo-emerald/15 text-demo-emerald",
      pink: "bg-demo-pink/15 text-demo-pink",
      amber: "bg-demo-amber/20 text-demo-amber",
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
      primary: "bg-brand-600 text-white hover:bg-brand-700",
      ghost: "text-brand-700 hover:bg-brand-50",
    },
  },
  defaultVariants: { intent: "primary" },
});
