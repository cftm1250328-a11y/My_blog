import Link from "next/link";
import { Container } from "@/components/container";
import { categories, postsHref, siteConfig, tags } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* ブログの説明 */}
      <section className="border-b border-border">
        <Container className="py-16 lg:py-24">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {siteConfig.name}
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-8 text-muted lg:text-lg">
            {siteConfig.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            href={postsHref()}
            className="mt-8 inline-flex h-11 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            すべての記事を見る →
          </Link>
        </Container>
      </section>

      {/* 絞り込みページへのリンク */}
      <Container className="space-y-14 py-14 lg:py-20">
        <section aria-labelledby="categories-heading">
          <h2 id="categories-heading" className="text-xl font-bold tracking-tight">
            カテゴリから探す
          </h2>
          {/* スマホ: 1列 / タブレット: 2列 / PC: 3列 */}
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={postsHref({ category: category.slug })}
                  className="group block h-full rounded-xl border border-border p-5 transition-colors hover:border-accent hover:bg-surface"
                >
                  <span className="font-semibold group-hover:text-accent">
                    {category.label}
                  </span>
                  {category.description && (
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {category.description}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="tags-heading">
          <h2 id="tags-heading" className="text-xl font-bold tracking-tight">
            タグから探す
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag.slug}>
                <Link
                  href={postsHref({ tag: tag.slug })}
                  className="inline-flex h-9 items-center rounded-full border border-border px-4 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  #{tag.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
