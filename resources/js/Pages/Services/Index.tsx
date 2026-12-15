import { Link } from '@inertiajs/react';
import SEOHead from '@/Components/SEOHead';
import { Arrow, PageHeader, ReachUs } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, Service } from '@/types';

interface ServicesIndexProps {
    meta: Meta;
    services: Service[];
}

export default function ServicesIndex({ meta, services }: ServicesIndexProps) {
    return (
        <Layout>
            <SEOHead meta={meta} />
            <PageHeader
                title="Engineering and construction services"
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
                description="Hire us for the whole project, from the plot survey to the finished building, or for one part of it."
            />

            <section className="sec sec-alt">
                <div className="wrap">
                    <div className="svc-cards">
                        {services.map((s) => (
                            <Link key={s.id} href={`/services/${s.slug}`} className="svc-card">
                                <h2>{s.title}</h2>
                                <p>{s.short_description}</p>
                                <span className="link-more">Learn more <Arrow size={16} /></span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="sec">
                <div className="wrap feature">
                    <figure className="feature-media">
                        <img src="/images/frame-mbalgong.webp" alt="3D structural model of a reinforced-concrete frame, four storeys" loading="lazy" width={1400} height={787} />
                        <figcaption>Structural model of the Mbalgong building, before construction</figcaption>
                    </figure>
                    <div>
                        <p className="kicker">Not sure where to start?</p>
                        <h2 className="h2 mt-3">Describe your project and we’ll tell you what it needs</h2>
                        <p className="lede mt-4">Whether you have a plot and an idea, a set of plans to check, or a build that needs supervising — start with a short description.</p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link href="/quote-request" className="btn btn-primary">Request a quote <Arrow /></Link>
                            <Link href="/plans" className="btn btn-line">Browse house plans</Link>
                        </div>
                    </div>
                </div>
            </section>

            <ReachUs />
        </Layout>
    );
}
