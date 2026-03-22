import { getAllPosts, getPost } from "../../../lib/markdown";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({ params }: { params: any }) {
  try {
    const { slug } = await params;
    const post = await getPost(slug);
    return (
      <main style={{ padding: 28 }}>
        <h1>{post.title}</h1>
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
