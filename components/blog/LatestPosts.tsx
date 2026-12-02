import Link from "next/link";
import { connection } from "next/server";
import BlogCard from "@/components/blog/BlogCard";
import { getPublishedPostsPage } from "@/lib/posts";

/** The three newest published posts. Renders nothing if there are none or the database is unreachable. */
export default async function LatestPosts({ n = 3 }: { n?: number }) {
  await connection(); // read the database at request time, never at build time
  let posts: Awaited<ReturnType<typeof getPublishedPostsPage>>["posts"] = [];
  try {
    posts = (await getPublishedPostsPage(1, n)).posts.slice(0, n);
  } catch (err) {
    console.error("[latest-posts] could not load posts", err);
  }
  if (posts.length === 0) return null;

  return (
    <section className="section">
      <div className="wrap">
        <div className="head">
          <div>
            <span className="eyebrow">From the blog</span>
            <h2 data-split>Latest Articles</h2>
          </div>
          <p data-reveal>Fresh insights on BIM, CAD and digital engineering from the Lotus Roots team.</p>
        </div>
        <div className="blog-grid">
          {posts.map((p) => <BlogCard key={p.id} post={p} />)}
        </div>
        <p className="latest-all"><Link href="/blog" className="textlink">View all articles</Link></p>
      </div>
    </section>
  );
}
