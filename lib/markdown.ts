import fs from "fs/promises";
import matter from "gray-matter";
import { marked } from "marked";
import path from "path";

const CONTENT_DIR = path.resolve(process.cwd(), "content");

function slugify(s: string) {
  return s
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9\-\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export async function getAllPosts() {
  try {
    const files = await fs.readdir(CONTENT_DIR);
    const mdFiles = files.filter(
      (f) => f.endsWith(".md") || f.endsWith(".markdown"),
    );
    const posts = await Promise.all(
      mdFiles.map(async (file) => {
        const raw = await fs.readFile(path.join(CONTENT_DIR, file), "utf-8");
        const { data } = matter(raw);
        const title = data?.title ?? file.replace(/\.(md|markdown)$/, "");
        const slug = data?.slug ?? slugify(title);
        // resolve image: prefer public/images/<name> if exists
        let image = undefined;
        if (data?.image) {
          const img = String(data.image);
          if (/^https?:\/\//.test(img) || img.startsWith("/")) {
            image = img;
          } else {
            const publicPath = path.join(
              process.cwd(),
              "public",
              "images",
              img,
            );
            const assetsPath = path.join(process.cwd(), "assets", img);
            try {
              // prefer public/images
              await fs.stat(publicPath);
              image = `/images/${img}`;
            } catch (e1) {
              try {
                // fallback to assets/ -- copy into public/assets so Next can serve it
                await fs.stat(assetsPath);
                const publicAssetsDir = path.join(
                  process.cwd(),
                  "public",
                  "assets",
                );
                await fs.mkdir(publicAssetsDir, { recursive: true });
                const target = path.join(publicAssetsDir, img);
                await fs.copyFile(assetsPath, target);
                image = `/assets/${img}`;
              } catch (err) {
                image = img;
              }
            }
          }
        }
        return { slug, title, date: data?.date ?? null, image };
      }),
    );
    return posts.sort((a, b) => {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  } catch (err) {
    return [];
  }
}

export async function getPost(slug: string) {
  const files = await fs.readdir(CONTENT_DIR);
  const mdFiles = files.filter(
    (f) => f.endsWith(".md") || f.endsWith(".markdown"),
  );
  for (const file of mdFiles) {
    const raw = await fs.readFile(path.join(CONTENT_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    const title = data?.title ?? file.replace(/\.(md|markdown)$/, "");
    const fileSlug = data?.slug ?? slugify(title);
    if (fileSlug === slug) {
      const html = marked.parse(content || "");
      // resolve image if present
      let image = undefined;
      if (data?.image) {
        const img = String(data.image);
        if (/^https?:\/\//.test(img) || img.startsWith("/")) {
          image = img;
        } else {
          const publicPath = path.join(process.cwd(), "public", "images", img);
          const assetsPath = path.join(process.cwd(), "assets", img);
          try {
            await fs.stat(publicPath);
            image = `/images/${img}`;
          } catch (e1) {
            try {
              await fs.stat(assetsPath);
              const publicAssetsDir = path.join(
                process.cwd(),
                "public",
                "assets",
              );
              await fs.mkdir(publicAssetsDir, { recursive: true });
              const target = path.join(publicAssetsDir, img);
              await fs.copyFile(assetsPath, target);
              image = `/assets/${img}`;
            } catch (err) {
              image = img;
            }
          }
        }
      }
      return {
        slug: fileSlug,
        title,
        date: data?.date ?? null,
        content: html,
        raw,
        image,
      };
    }
  }
  throw new Error("Post not found");
}
