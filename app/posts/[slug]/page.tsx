import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Box } from "@/components/box";
import { Container } from "@/components/container";
import { Markdown } from "@/components/markdown";
import { PostMeta } from "@/components/post-meta";
import { getAllPosts, getPost } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

// 存在しない slug は 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <Container className="py-10 lg:py-16">
      <Box as="article" className="mx-auto max-w-3xl lg:p-12">
        <header className="border-b border-border pb-8">
          <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4">
            <PostMeta post={post} />
          </div>
        </header>
        <div className="prose prose-zinc mt-10 max-w-none prose-a:text-accent prose-img:my-8">
          <Markdown slug={post.slug} content={post.content} />
        </div>
      </Box>
    </Container>
  );
}
