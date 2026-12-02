import { Suspense } from "react";
import { connection } from "next/server";
import BlogCard from "@/components/blog/BlogCard";
import PageHero from "@/components/lr/PageHero";
import { getPublishedPostsPage } from "@/lib/posts";

export const metadata = {
    title: "Blog",
    description: "Insights, guides, and updates on BIM, CAD, digital engineering, and technology from the team at Lotus Roots Technologies.",
    alternates: {
        canonical: "https://www.thelotusroots.co.uk/blog/",
    },
};

// Posts are managed in the admin dashboard (/admin) and read from its database.
async function Posts() {
    await connection(); // read the database at request time, never at build time
    let data: Awaited<ReturnType<typeof getPublishedPostsPage>> | null = null;
    try {
        data = await getPublishedPostsPage(1, 100);
    } catch (err) {
        console.error("[blog] could not load posts", err);
    }

    if (!data) {
        return <p className="blog-empty" role="alert">We couldn&apos;t load the blog right now. Please try again shortly.</p>;
    }

    if (data.posts.length === 0) {
        return <p className="blog-empty">No blog posts found. Check back soon.</p>;
    }

    return (
        <div className="blog-grid">
            {data.posts.map((post) => (
                <BlogCard key={post.id} post={post} />
            ))}
        </div>
    );
}

function GridSkeleton() {
    return (
        <div className="blog-grid" aria-busy="true">
            {[0, 1, 2].map((i) => (
                <div key={i} className="blog-skel" aria-hidden="true" />
            ))}
        </div>
    );
}

export default function BlogPage() {
    return (
        <>
            <PageHero
                eyebrow="Insights and resources"
                title="AEC Industry Insights: BIM, CAD & Digital Engineering Blog"
                highlight="BIM, CAD & Digital Engineering Blog"
                crumb="Blog"
                image="team"
                lead="Stay up to date with the latest insights on BIM, CAD, digital engineering, and technology solutions for the AEC industry."
            />
            <section className="section">
                <div className="wrap">
                    <Suspense fallback={<GridSkeleton />}>
                        <Posts />
                    </Suspense>
                </div>
            </section>
        </>
    );
}
