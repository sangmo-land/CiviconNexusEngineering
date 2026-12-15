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
                title="Services"
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
                description="Hire us for the whole project, from the plot survey to the finished building, or for one part of it."
            />

            <section className="sec">
                <div className="wrap svc-layout">
                    <div>
                        <h2 className="h2">Engineering and construction</h2>
                        <p className="mt-3 muted">Not sure which you need? Describe your project and we’ll tell you where to start.</p>
                        <p className="mt-6"><Link href="/quote-request" className="btn btn-primary">Describe your project <Arrow /></Link></p>
                    </div>
                    <ul className="svc-list">
                        {services.map((s) => (
                            <li key={s.id}>
                                <Link href={`/services/${s.slug}`}>
                                    <h3>{s.title}</h3>
                                    <p>{s.short_description}</p>
                                    <Arrow size={20} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="sec-tight sec-alt">
                <div className="wrap flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="h3">Looking for a house plan?</h2>
                        <p className="muted mt-1">Ready-made plans you can download, or have us adapt to your plot.</p>
                    </div>
                    <Link href="/plans" className="btn btn-line">Browse house plans</Link>
                </div>
            </section>

            <ReachUs />
        </Layout>
    );
}
