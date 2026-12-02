import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getPublishedPost, getRedirectTarget, type Post } from "@/lib/posts";
import { buildPostMetadata } from "@/lib/post-metadata";
import { sanitizePostHtml } from "@/lib/sanitize";
import { buildAllSchemas, schemaTemplate, serializeJsonLd, type SchemaSource } from "@/lib/schema";

interface PageProps {
    params: Promise<{ slug: string }>;
}

// Posts are managed in the admin dashboard (/admin) and read from its database.
async function loadPost(slug: string): Promise<{ post: Post | null; failed: boolean }> {
    try {
        return { post: await getPublishedPost(slug), failed: false };
    } catch (err) {
        console.error("[blog/slug] could not load post", err);
        return { post: null, failed: true };
    }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const { post } = await loadPost(slug);
    return post ? buildPostMetadata(post) : { title: "Blog" };
}

const plainText = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

async function PostContent({ params }: PageProps) {
    const { slug } = await params;
    const { post, failed } = await loadPost(slug);

    if (failed) {
        return (
            <div className="container mx-auto px-6 text-center py-24">
                <h1 className="text-3xl font-bold text-white mb-4">Temporarily unavailable</h1>
                <p className="text-gray-400">We couldn&apos;t load this post right now. Please try again shortly.</p>
            </div>
        );
    }
    if (!post) {
        // A renamed post: send the old URL to the new one.
        const target = await getRedirectTarget(slug).catch(() => null);
        if (target) permanentRedirect(target);
        notFound();
    }

    const date = post.published_at ? new Date(post.published_at) : new Date(post.created_at);
    const formattedDate = date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const html = sanitizePostHtml(post.content_html);
    const readTime = Math.max(1, Math.round(plainText(html).split(" ").length / 200));

    const source: SchemaSource = {
        post_type: post.post_type,
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        meta_description: post.meta_description,
        meta_keywords: post.meta_keywords,
        canonical_url: post.canonical_url,
        author_name: post.author_name,
        featured_image_url: post.featured_image_url,
        published_at: post.published_at,
        updated_at: post.updated_at,
        faqs: post.auto_faq_schema ? post.faqs : [],
    };
    const schemas = [
        ...buildAllSchemas(source, post.custom_schemas),
        ...(post.custom_schemas.some((c) => c.type === "BreadcrumbList") ? [] : [schemaTemplate("BreadcrumbList", source)]),
    ];

    return (
        <article className="page-top blog-post">
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(s) }} />
            ))}
            <div className="wrap">
                <header className="blog-head">
                    <nav className="crumb" aria-label="breadcrumb">
                        <Link href="/">Home</Link><span className="sep">/</span>
                        <Link href="/blog">Blog</Link><span className="sep">/</span>
                        <span className="now">{post.title}</span>
                    </nav>
                    {post.focus_keyphrase && <span className="eyebrow">{post.focus_keyphrase}</span>}
                    <h1 className="title">{post.title}</h1>
                    <p className="blog-by">
                        <span>{formattedDate}</span>
                        <span>{readTime} min read</span>
                        {post.author_name && <span>{post.author_name}</span>}
                    </p>
                    {post.excerpt && <p className="blog-excerpt">{post.excerpt}</p>}
                </header>

                {post.featured_image_url && (
                    <div className="blog-cover">
                        <Image
                            src={post.featured_image_url}
                            alt={post.featured_image_alt || post.title}
                            fill
                            priority
                            sizes="(min-width: 1024px) 1100px, 100vw"
                        />
                    </div>
                )}

                {/* Content Body (HTML written in the admin editor, sanitized) */}
                <div className="blog-body" dangerouslySetInnerHTML={{ __html: html }} />

                <footer className="blog-foot">
                    <Link href="/blog" className="textlink">Back to Blog</Link>
                    <Link href="/contact" className="btn"><span className="lbl"><span>Talk to our experts</span><span aria-hidden="true">Talk to our experts</span></span></Link>
                </footer>
            </div>
        </article>
    );
}

export default function BlogPostPage({ params }: PageProps) {
    return (
        <Suspense
            fallback={
                <div className="page-top blog-empty" aria-busy="true">Loading</div>
            }
        >
            <PostContent params={params} />
        </Suspense>
    );
}
