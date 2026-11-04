import type { Metadata } from "next";
import Link from "next/link";
import { Box } from "@/components/box";
import { Container } from "@/components/container";
import { PostMeta } from "@/components/post-meta";
import { categoryLabel, tagLabel } from "@/lib/format";
import { filterPosts, getAllPosts } from "@/lib/posts";
import { postsHref } from "@/lib/site";

export const metadata: Metadata = { title: "記事一覧" };

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function PostsPage({ searchParams }: Props) {
  const query = await searchParams;
  const category = first(query.category);
  const tag = first(query.tag);
  const posts = filterPosts(getAllPosts(), { category, tag });

  const heading = category
    ? `カテゴリ: ${categoryLabel(category)}`
    : tag
      ? `タグ: #${tagLabel(tag)}`
      : "すべての記事";

  return (
    <Container className="space-y-6 py-10 lg:py-16">
      <Box>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h1>
        <p className="mt-2 text-sm text-muted">
          {posts.length} 件
          {(category || tag) && (
            <>
              {" ・ "}
              <Link href={postsHref()} className="text-accent hover:underline">
                絞り込みを解除
              </Link>
            </>
          )}
        </p>
      </Box>

      {posts.length === 0 ? (
        <Box>
          <p className="text-muted">該当する記事はまだありません。</p>
        </Box>
      ) : (
        <ul className="space-y-4">
          {posts.map((post) => (
            <Box as="li" key={post.slug}>
              <Link href={`/posts/${post.slug}`} className="group block">
                <h2 className="text-lg font-semibold group-hover:text-accent sm:text-xl">
                  {post.title}
                </h2>
                {post.description && (
                  <p className="mt-2 text-sm leading-6 text-muted">{post.description}</p>
                )}
              </Link>
              <div className="mt-3">
                <PostMeta post={post} />
              </div>
            </Box>
          ))}
        </ul>
      )}
    </Container>
  );
}
