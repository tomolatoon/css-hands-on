/** @type {import("prettier").Config} */
export default {
  plugins: ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  tailwindStylesheet: "./src/styles/global.css",
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
        // テンプレート内の日本語 + <code> 混在テキストが printWidth=80 を超えると
        // インライン要素が <code\n>text</code\n> のハギング形式に折り返される。
        // 9999 にしてテンプレートの改行を実質無効化し、可読性を保つ。
        printWidth: 9999,
      },
    },
  ],
};
