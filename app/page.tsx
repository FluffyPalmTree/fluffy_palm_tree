import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "../lib/markdown";

function normalizeSrc(s?: string) {
  if (!s)
    return "https://images.unsplash.com/photo-1503264116251-35a269479413?q=80&w=800&auto=format&fit=crop";
  if (/^https?:\/\//.test(s) || s.startsWith("/")) return s;
  if (s.startsWith("assets/")) return "/" + s;
  return "/assets/" + s;
}

export default async function Home() {
  const posts = await getAllPosts();
  const featured = posts.slice(0, 6);

  return (
    <div>
      <nav className="site-nav">
        <Link href="/" className="brand">
          Fluffy Palm Tree
        </Link>
        <div className="nav-links">
          <Link href="/blog">Journal</Link>
          <a href="#shop">Store</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <header className="prod-header">
        <h2>TAPERS</h2>
        <p className="muted">Functional & Purposeful</p>
      </header>

      <main>
        <section className="prod-grid">
          {featured.map((p) => {
            const img = normalizeSrc(p.image);
            return (
              <article className="prod-card" key={p.slug}>
                <Link href={`/blog/${p.slug}`}>
                  <div className="prod-image">
                    <Image
                      src={img}
                      alt={p.title}
                      width={420}
                      height={420}
                      loading="eager"
                      style={{
                        objectFit: "cover",
                        width: "100%",
                        height: "auto",
                      }}
                    />
                  </div>
                </Link>
                <div className="prod-meta">
                  <div className="kicker">MADE TO ORDER</div>
                  <h3>{p.title}</h3>
                  <div className="subtitle">
                    {(p as any).description ?? "—"}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}
