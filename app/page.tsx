import Link from "next/link";
import { getAllPosts } from "../lib/markdown";

export default async function Home() {
  const posts = await getAllPosts();
  const featured = posts.slice(0, 8);
  return (
    <div>
      <nav className="site-nav">
        <a className="brand" href="/">
          Fluffy Palm Tree
        </a>
        <div className="nav-links">
          <a href="/blog">Blog</a>
          <a href="#gallery">Gallery</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <div className="mag-masthead">
        <h1>CREATIVE MAG</h1>
        <div className="mag-sub">
          A curated selection of photography, still life and editorial features
          — presented in a clean magazine layout.
        </div>
      </div>

      <main>
        <div className="mag-grid">
          {featured.map((p, i) => {
            const spanClass =
              i === 0 || i === 3 ? "mag-item span-2" : "mag-item";
            const imgSrc =
              p.image ??
              `https://images.unsplash.com/photo-1${i}?q=80&w=1200&auto=format&fit=crop`;
            return (
              <article className={spanClass} key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  style={{ display: "block", height: "100%" }}
                >
                  <img src={imgSrc} alt={p.title} />
                </Link>
                <div className="mag-caption">
                  <div className="kicker">Feature</div>
                  <h3>{p.title}</h3>
                </div>
              </article>
            );
          })}
        </div>

        <div style={{ maxWidth: 960, margin: "28px auto", padding: "0 20px" }}>
          <p className="mag-sub">
            Our magazine is a vibrant tapestry of articles, features, and
            stories that explore diverse aspects of lifestyle, including
            wellness, travel, fashion, art, food, and relationships. We aim to
            create a space where readers can find inspiration, practical tips,
            and thoughtful, picture-making insights to enhance their overall
            well-being and cultivate a life that aligns with their unique art
            aspirations.
          </p>
        </div>

        <div className="mag-strip">
          {featured.slice(0, 4).map((p, i) => {
            const s =
              p.image ??
              `https://images.unsplash.com/photo-2${i}?q=80&w=800&auto=format&fit=crop`;
            return <img key={p.slug + "-strip-" + i} src={s} alt={p.title} />;
          })}
        </div>
      </main>
    </div>
  );
}
