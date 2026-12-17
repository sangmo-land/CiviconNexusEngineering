import { Link } from '@inertiajs/react';
import { PlanSpecs, formatPrice } from '@/Components/PlanSpecs';
import SEOHead from '@/Components/SEOHead';
import { Arrow, Media, PageHeader, Pagination, ReachUs, storageUrl } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { HousePlan, Meta, PaginatedData } from '@/types';

interface HousePlansIndexProps {
    meta: Meta;
    housePlans: PaginatedData<HousePlan>;
}

export default function HousePlansIndex({ meta, housePlans }: HousePlansIndexProps) {
    return (
        <Layout>
            <SEOHead meta={meta} />
            <PageHeader
                kicker="Ready to build"
                title={<>House <em>plans</em></>}
                crumbs={[{ label: 'Home', href: '/' }, { label: 'House plans' }]}
                description="Ready-made house designs you can download as a PDF. We can adapt any of them to your plot and budget, or draw one from scratch."
                image="/images/slide-mbalgong-front.webp"
            />

            <section className="sec bg-tint">
                <div className="wrap">
                    {housePlans.data.length ? (
                        <div className="grid-cards">
                            {housePlans.data.map((plan) => (
                                <Link key={plan.id} href={`/plans/${plan.slug}`} className="card">
                                    <Media src={storageUrl(plan.preview_image)} alt={plan.title} ratio="4 / 3" />
                                    <div className="card-body">
                                        <h2>{plan.title}</h2>
                                        <PlanSpecs plan={plan} />
                                        <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-4">
                                            <p className="price">{formatPrice(plan.price)}</p>
                                            <span className="link-more">View plan <Arrow size={16} /></span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="lede">New plans are being prepared. In the meantime, we can design one for your plot.</p>
                    )}
                    <Pagination data={housePlans} label="House plans" />
                </div>
            </section>

            <ReachUs title="Want a plan drawn for your plot?" text="Send us the plot dimensions and what you need — bedrooms, floors, budget. We’ll design around it." />
        </Layout>
    );
}
