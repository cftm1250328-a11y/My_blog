import Image from "next/image";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { resolvePostImage } from "@/lib/posts";

/** 記事本文の Markdown を描画する（サーバーコンポーネント） */
export function Markdown({ slug, content }: { slug: string; content: string }) {
  const components: Components = {
    img: ({ src, alt = "", title }) => {
      if (typeof src !== "string") return null;
      const image = resolvePostImage(slug, src);

      if (image.kind === "external") {
        // 外部画像は最適化せずそのまま表示
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={image.src} alt={alt} title={title} loading="lazy" />;
      }

      return (
        <Image
          src={image.src}
          alt={alt}
          title={title}
          width={image.width}
          height={image.height}
          sizes="(min-width: 768px) 720px, 100vw"
          className="h-auto w-full rounded-lg"
        />
      );
    },
  };

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  );
}
