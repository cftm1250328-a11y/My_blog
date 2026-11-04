import Link from "next/link";
import { categoryLabel, formatDate, tagLabel } from "@/lib/format";
import type { PostMeta as PostMetaType } from "@/lib/posts";
import { postsHref } from "@/lib/site";

/** 日付・カテゴリ・タグの行（一覧と記事ページで共通） */
export function PostMeta({ post }: { post: PostMetaType }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      {post.category && (
        <Link
          href={postsHref({ category: post.category })}
          className="rounded bg-surface px-2 py-0.5 hover:text-accent"
        >
          {categoryLabel(post.category)}
        </Link>
      )}
      {post.tags.map((tag) => (
        <Link key={tag} href={postsHref({ tag })} className="hover:text-accent">
          #{tagLabel(tag)}
        </Link>
      ))}
    </div>
  );
}
