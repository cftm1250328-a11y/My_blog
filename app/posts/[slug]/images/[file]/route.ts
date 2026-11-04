import fs from "node:fs";
import path from "node:path";
import {
  IMAGE_CONTENT_TYPES,
  getAllPostImages,
  getPostImagePath,
} from "@/lib/posts";

/** content/posts/<slug>/images/<file> を /posts/<slug>/images/<file> として配信する */

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostImages();
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string; file: string }> },
) {
  const { slug, file } = await params;
  const fileName = decodeURIComponent(file);
  const filePath = getPostImagePath(slug, fileName);
  if (!filePath) return new Response("Not Found", { status: 404 });

  return new Response(fs.readFileSync(filePath), {
    headers: {
      "Content-Type": IMAGE_CONTENT_TYPES[path.extname(fileName).toLowerCase()],
      "Cache-Control": "public, max-age=3600",
    },
  });
}
