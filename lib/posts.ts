import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { imageSize } from "image-size";

/**
 * 記事は content/posts/<slug>/index.md に置く。
 * 画像は同じフォルダの images/ に置き、Markdown からは `images/xxx.png` で参照する。
 */
const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const IMAGE_DIR_NAME = "images";

const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]*$/;

export const IMAGE_CONTENT_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

export type PostMeta = {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  description?: string;
  category?: string;
  tags: string[];
};

export type Post = PostMeta & { content: string };

function toDateString(value: unknown, slug: string): string {
  // YAML の日付は Date として読まれるので、日付部分だけ取り出す
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  throw new Error(`[${slug}] frontmatter の date は YYYY-MM-DD 形式で書いてください`);
}

function readPost(slug: string): Post | null {
  if (!SLUG_PATTERN.test(slug)) return null;
  const file = path.join(POSTS_DIR, slug, "index.md");
  if (!fs.existsSync(file)) return null;

  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  if (data.draft === true && process.env.NODE_ENV === "production") return null;
  if (typeof data.title !== "string") {
    throw new Error(`[${slug}] frontmatter に title がありません`);
  }

  return {
    slug,
    title: data.title,
    date: toDateString(data.date, slug),
    description: typeof data.description === "string" ? data.description : undefined,
    category: typeof data.category === "string" ? data.category : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    content,
  };
}

/** 新しい順に並んだ全記事（本文なし） */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => readPost(entry.name))
    .filter((post): post is Post => post !== null)
    .map((post): PostMeta => {
      const meta: Partial<Post> = { ...post };
      delete meta.content;
      return meta as PostMeta;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | null {
  return readPost(slug);
}

export function filterPosts(
  posts: PostMeta[],
  filter: { category?: string; tag?: string },
): PostMeta[] {
  return posts.filter(
    (post) =>
      (!filter.category || post.category === filter.category) &&
      (!filter.tag || post.tags.includes(filter.tag)),
  );
}

/* ---------- 画像 ---------- */

/** 記事フォルダ内の画像ファイルの実パス。不正な名前なら null */
export function getPostImagePath(slug: string, fileName: string): string | null {
  if (!SLUG_PATTERN.test(slug)) return null;
  // パス区切りや先頭ドットを含む名前は受け付けない（ディレクトリトラバーサル対策）
  if (fileName !== path.basename(fileName) || fileName.startsWith(".")) return null;
  if (!(path.extname(fileName).toLowerCase() in IMAGE_CONTENT_TYPES)) return null;

  const file = path.join(POSTS_DIR, slug, IMAGE_DIR_NAME, fileName);
  return fs.existsSync(file) ? file : null;
}

/** 全記事の画像（静的生成用） */
export function getAllPostImages(): { slug: string; file: string }[] {
  return getAllPosts().flatMap(({ slug }) => {
    const dir = path.join(POSTS_DIR, slug, IMAGE_DIR_NAME);
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((file) => getPostImagePath(slug, file) !== null)
      .map((file) => ({ slug, file }));
  });
}

export type ResolvedImage =
  | { kind: "local"; src: string; width: number; height: number }
  | { kind: "external"; src: string };

/**
 * Markdown 内の画像パスを、表示用の URL とサイズに変換する。
 * - `images/foo.png` / `./images/foo.png` → /posts/<slug>/images/foo.png
 * - `https://...` → そのまま（外部画像）
 */
export function resolvePostImage(slug: string, src: string): ResolvedImage {
  if (/^https?:\/\//.test(src)) return { kind: "external", src };

  const relative = path.posix.normalize(decodeURI(src)).replace(/^\.\//, "");
  const [dir, fileName, ...rest] = relative.split("/");
  const file =
    dir === IMAGE_DIR_NAME && fileName && rest.length === 0
      ? getPostImagePath(slug, fileName)
      : null;

  if (!file) {
    throw new Error(
      `[${slug}] 画像 "${src}" が見つかりません。content/posts/${slug}/${IMAGE_DIR_NAME}/ に置いて "${IMAGE_DIR_NAME}/ファイル名" で参照してください`,
    );
  }

  const { width, height } = imageSize(fs.readFileSync(file));
  return {
    kind: "local",
    src: `/posts/${slug}/${IMAGE_DIR_NAME}/${encodeURIComponent(fileName)}`,
    width,
    height,
  };
}
