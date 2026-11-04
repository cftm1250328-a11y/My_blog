/**
 * サイト全体の設定。
 * ブログ名・説明文・絞り込み項目はここを書き換えるだけで反映されます。
 */

export const siteConfig = {
  name: "my-blog",
  /** <meta name="description"> と OGP に使う短い説明 */
  description: "日々の学びや気づきを書き留めるブログです。",
  /** ホームのヒーロー部分に表示する紹介文（段落ごとに配列で） */
  intro: [
    "ここにブログの紹介文を書きます。どんなテーマを扱っているのか、誰に向けて書いているのかを簡単に説明しましょう。",
    "下のカテゴリやタグから、気になる記事を絞り込んで探せます。",
  ],
} as const;

export type FilterItem = {
  slug: string;
  label: string;
  description?: string;
};

/** カテゴリ（記事は1つのカテゴリに属する想定） */
export const categories: FilterItem[] = [
  { slug: "tech", label: "技術", description: "プログラミングや開発ツールについて" },
  { slug: "life", label: "日記", description: "日々の出来事や考えたこと" },
  { slug: "books", label: "読書", description: "読んだ本の感想とメモ" },
];

/** タグ（記事に複数付けられる想定） */
export const tags: FilterItem[] = [
  { slug: "nextjs", label: "Next.js" },
  { slug: "react", label: "React" },
  { slug: "typescript", label: "TypeScript" },
  { slug: "css", label: "CSS" },
  { slug: "tips", label: "Tips" },
];

/** グローバルナビゲーション */
export const navItems = [
  { href: "/", label: "ホーム" },
  { href: "/posts", label: "記事一覧" },
] as const;

/**
 * 絞り込みページへの URL を組み立てる。
 * URL 設計を変える場合（例: /categories/[slug] に移行）はここだけ直せば済みます。
 */
export function postsHref(filter?: { category?: string; tag?: string }) {
  const params = new URLSearchParams();
  if (filter?.category) params.set("category", filter.category);
  if (filter?.tag) params.set("tag", filter.tag);
  const query = params.toString();
  return query ? `/posts?${query}` : "/posts";
}
