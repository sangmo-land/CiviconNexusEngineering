import { Link } from '@inertiajs/react';
import SEOHead from '@/Components/SEOHead';
import { PageHeader, Pagination, ReachUs, formatDate } from '@/Components/ui';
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
                title="Advice for building in Cameroon"
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Advice' }]}
                description="Practical notes from our engineers on foundations, structure, permits and planning a build."
            />

            <section className="sec bg-paper">
                <div className="wrap">
                    {posts.data.length ? (
                        <ul className="post-list">
                            {posts.data.map((post) => (
                                <li key={post.id}>
                                    <Link href={`/blog/${post.slug}`}>
                                        {post.published_at ? <time dateTime={post.published_at}>{formatDate(post.published_at, 'short')}</time> : <span />}
                                        <h2>{post.title}</h2>
                                        {post.excerpt && <p>{post.excerpt}</p>}
                                    </Link>
                                </li>
                            ))}
                        </ul>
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
