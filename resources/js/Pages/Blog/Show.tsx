import { Link } from '@inertiajs/react';
import SEOHead from '@/Components/SEOHead';
import { Arrow, Crumbs, ReachUs, WhatsAppIcon, formatDate, storageUrl } from '@/Components/ui';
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
                <header className="phead" style={post.featured_image ? { paddingBottom: 'clamp(5rem, 4rem + 4vw, 7.5rem)' } : undefined}>
                    <div className="wrap">
                        <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'Advice', href: '/blog' }, { label: post.title }]} />
                        <p className="kicker">Advice</p>
                        <h1 className="h2" style={{ maxWidth: '22ch' }}>{post.title}</h1>
                        <p className="article-meta">
                            {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>}
                            {post.published_at && ' · '}
                            {readingTime(post.content)} min read
                        </p>
                        {post.excerpt && <p className="lede">{post.excerpt}</p>}
                    </div>
                </header>

                {post.featured_image && (
                    <div className="wrap article-cover">
                        <img src={storageUrl(post.featured_image)} alt="" />
                    </div>
                )}

                <div className="wrap sec">
                    <div className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
                    <div className="mt-12 flex max-w-[44rem] flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6">
                        <Link href="/blog" className="link-more"><Arrow className="rotate-180" size={16} /> All articles</Link>
                        <a className="btn btn-wa btn-sm" href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${share}`)}`} target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon size={18} /> Share on WhatsApp
                        </a>
                    </div>
                </div>
            </article>

            <ReachUs title="Have a question about your build?" text="Ask us directly — by phone or WhatsApp, in English or French." />
        </Layout>
    );
}
