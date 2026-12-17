import { Link } from '@inertiajs/react';
import SEOHead from '@/Components/SEOHead';
import { Arrow, PHONE, PHONE_HREF, PageHeader, ReachUs, WHATSAPP_URL, WhatsAppIcon } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, Service } from '@/types';

interface ServiceShowProps {
    meta: Meta;
    service: Service;
}

export default function ServiceShow({ meta, service }: ServiceShowProps) {
    return (
        <Layout>
            <SEOHead meta={meta} />
            <PageHeader
                kicker="Service"
                title={service.title}
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: service.title }]}
                description={service.short_description}
                image="/images/frame-mbalgong.webp"
            />

            <section className="sec">
                <div className="wrap detail-grid">
                    <div>
                        <div className="prose" dangerouslySetInnerHTML={{ __html: service.description }} />
                        <p className="mt-10">
                            <Link href="/projects" className="link-more">See the buildings we’ve worked on <Arrow size={16} /></Link>
                        </p>
                    </div>
                    <aside className="detail-aside">
                        <div className="aside-box">
                            <h2>Talk to an engineer</h2>
                            <p className="mt-2 muted">Tell us about your plot and what you want to build.</p>
                            <div className="mt-5 grid gap-2">
                                <Link href="/quote-request" className="btn btn-primary btn-block">Request a quote</Link>
                                <a href={PHONE_HREF} className="btn btn-line btn-block">{PHONE}</a>
                                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-block"><WhatsAppIcon /> WhatsApp</a>
                            </div>
                        </div>
                        <p className="mt-5"><Link href="/services" className="link-more"><Arrow className="rotate-180" size={16} /> All services</Link></p>
                    </aside>
                </div>
            </section>

            <ReachUs />
        </Layout>
    );
}
