import Link from "next/link";
import { getAllPosts } from "../../lib/markdown";

export default async function BlogIndex() {
  const posts = await getAllPosts();
  return (
    <main style={{ padding: 28 }}>
      <h1>文章列表</h1>
      <ul>
        {posts.map((p) => (
          <li key={p.slug} style={{ margin: "8px 0" }}>
            <Link href={`/blog/${p.slug}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
