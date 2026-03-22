import Image from "next/image";
import { getAllPosts, getPost } from "../../../lib/markdown";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({ params }: { params: any }) {
  try {
    const { slug } = await params;
    const post = await getPost(slug);
    function normalizeSrc(s?: string) {
      if (!s)
        return "https://images.unsplash.com/photo-1503264116251-35a269479413?q=80&w=1200&auto=format&fit=crop";
      if (/^https?:\/\//.test(s) || s.startsWith("/")) return s;
      if (s.startsWith("assets/")) return "/" + s;
      return "/assets/" + s;
    }
    return (
      <main style={{ padding: 28 }}>
        <h1>{post.title}</h1>
        {post.image && (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 420,
              margin: "18px 0",
            }}
          >
            <Image
              src={normalizeSrc(post.image)}
              alt={post.title}
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        )}
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </main>
    );
  } catch (err) {
    return (
      <main style={{ padding: 28 }}>
        <h1>找不到文章</h1>
      </main>
    );
  }
}
