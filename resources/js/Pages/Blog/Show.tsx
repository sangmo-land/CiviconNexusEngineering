import { Link } from '@inertiajs/react';
import SEOHead from '@/Components/SEOHead';
import { Arrow, Crumbs, ReachUs, formatDate, storageUrl } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, Post } from '@/types';

interface BlogShowProps {
    meta: Meta;
    post: Post;
}

function readingTime(html: string) {
    const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 220));
}

export default function BlogShow({ meta, post }: BlogShowProps) {
    const share = typeof window !== 'undefined' ? window.location.href : '';

    return (
        <Layout>
            <SEOHead meta={meta} />

            <article>
                <header className="phead">
                    <div className="wrap">
                        <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'Advice', href: '/blog' }, { label: post.title }]} />
                        <h1 className="h1" style={{ maxWidth: '24ch' }}>{post.title}</h1>
                        <p className="mt-4 muted">
                            {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>}
                            {post.published_at && ' · '}
                            {readingTime(post.content)} min read
                        </p>
                        {post.excerpt && <p className="lede">{post.excerpt}</p>}
                    </div>
                </header>

                {post.featured_image && (
                    <div className="wrap mt-8">
                        <img src={storageUrl(post.featured_image)} alt="" className="w-full rounded-md object-cover" style={{ maxHeight: '32rem' }} />
                    </div>
                )}

                <div className="wrap sec">
                    <div className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
                    <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
                        <Link href="/blog" className="link-more"><Arrow className="rotate-180" size={16} /> All articles</Link>
                        <a className="link" href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${share}`)}`} target="_blank" rel="noopener noreferrer">
                            Share on WhatsApp
                        </a>
                    </div>
                </div>
            </article>

            <ReachUs title="Have a question about your build?" text="Ask us directly — by phone or WhatsApp, in English or French." />
        </Layout>
    );
}
