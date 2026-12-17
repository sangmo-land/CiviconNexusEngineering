import { Link } from '@inertiajs/react';
import SEOHead from '@/Components/SEOHead';
import { Arrow, PageHeader, Pagination, ReachUs, formatDate } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, PaginatedData, Post } from '@/types';

interface BlogIndexProps {
    meta: Meta;
    posts: PaginatedData<Post>;
}

export default function BlogIndex({ meta, posts }: BlogIndexProps) {
    return (
        <Layout>
            <SEOHead meta={meta} />
            <PageHeader
                kicker="Advice"
                title={<>Building in Cameroon, <em>explained</em></>}
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Advice' }]}
                description="Practical notes from our engineers on foundations, structure, permits and planning a build."
            />

            <section className="sec bg-tint">
                <div className="wrap">
                    {posts.data.length ? (
                        <div className="acards">
                            {posts.data.map((post) => (
                                <Link key={post.id} href={`/blog/${post.slug}`} className="acard">
                                    {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>}
                                    <h2>{post.title}</h2>
                                    {post.excerpt && <p>{post.excerpt}</p>}
                                    <span className="link-more">Read the article <Arrow size={16} /></span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="lede">No articles yet.</p>
                    )}
                    <Pagination data={posts} label="Articles" />
                </div>
            </section>

            <ReachUs title="Have a question about your build?" text="Ask us directly — by phone or WhatsApp, in English or French." />
        </Layout>
    );
}
