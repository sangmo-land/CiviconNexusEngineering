import { Link, usePage } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { PlanSpecs, formatPrice } from '@/Components/PlanSpecs';
import SEOHead from '@/Components/SEOHead';
import { Arrow, Crumbs, Media, PHONE, PHONE_HREF, ReachUs, storageUrl } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { HousePlan, Meta } from '@/types';

interface HousePlanShowProps {
    meta: Meta;
    housePlan: HousePlan;
}

export default function HousePlanShow({ meta, housePlan }: HousePlanShowProps) {
    const dialog = useRef<HTMLDialogElement>(null);
    const errors = (usePage().props.errors ?? {}) as Record<string, string>;
    const action = `/plans/${housePlan.slug}/download`;

    // The download is a plain GET; if the email fails validation we come back here with the error.
    useEffect(() => {
        if (errors.email) dialog.current?.showModal();
    }, [errors.email]);

    return (
        <Layout>
            <SEOHead meta={meta} />

            <header className="phead">
                <div className="wrap">
                    <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'House plans', href: '/plans' }, { label: housePlan.title }]} />
                    <div className="plan-head">
                        <Media src={storageUrl(housePlan.preview_image)} alt={housePlan.title} ratio="4 / 3" eager className="media-rounded" />
                        <div>
                            <p className="kicker">House plan</p>
                            <h1 className="h2">{housePlan.title}</h1>
                            <p className="price mt-4" style={{ fontSize: '2rem' }}>{formatPrice(housePlan.price)}</p>
                            <div className="mt-6 border-t border-white/10 pt-6"><PlanSpecs plan={housePlan} large /></div>
                            <div className="mt-8 grid gap-3 sm:grid-cols-2">
                                <button type="button" className="btn btn-orange" onClick={() => dialog.current?.showModal()}>
                                    Download the PDF
                                </button>
                                <Link href="/quote-request" className="btn btn-line-light">Have it adapted</Link>
                            </div>
                            <p className="small mt-3" style={{ color: 'var(--on-dark-2)' }}>We ask for your email before the download starts.</p>
                        </div>
                    </div>
                </div>
            </header>

            {housePlan.description && (
                <section className="sec">
                    <div className="wrap detail-grid">
                        <div>
                            <p className="kicker">The design</p>
                            <h2 className="h2 mt-4">About this <em>plan</em></h2>
                            <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: housePlan.description }} />
                        </div>
                        <aside className="detail-aside">
                            <div className="aside-box">
                                <h2>Building it in Cameroon?</h2>
                                <p className="mt-2 muted">We can adjust this plan to your plot and soil, calculate the structure and price the construction.</p>
                                <div className="mt-5 grid gap-2">
                                    <Link href="/quote-request" className="btn btn-primary btn-block">Request a quote</Link>
                                    <a href={PHONE_HREF} className="btn btn-line btn-block">{PHONE}</a>
                                </div>
                            </div>
                            <p className="mt-5"><Link href="/plans" className="link-more"><Arrow className="rotate-180" size={16} /> All house plans</Link></p>
                        </aside>
                    </div>
                </section>
            )}

            <ReachUs title="Want this plan adapted?" text="We can change the layout, size or number of floors to suit your plot and budget — or design something new." />

            <dialog ref={dialog} className="modal" aria-labelledby="dl-title">
                <div className="flex items-start justify-between gap-4">
                    <h2 id="dl-title" className="h3">Download “{housePlan.title}”</h2>
                    <button type="button" className="btn btn-line btn-sm" onClick={() => dialog.current?.close()}>Close</button>
                </div>
                <p className="mt-3 muted">Enter your email address and the PDF will download.</p>
                <form method="get" action={action} className="mt-5 grid gap-4" onSubmit={() => setTimeout(() => dialog.current?.close(), 300)}>
                    <div className="field">
                        <label htmlFor="dl-email" className="label">Email address</label>
                        <input id="dl-email" name="email" type="email" required autoComplete="email" className="input" placeholder="you@example.com" />
                        {errors.email && <p className="field-error">{errors.email}</p>}
                    </div>
                    <button type="submit" className="btn btn-primary btn-block">Download PDF</button>
                </form>
            </dialog>
        </Layout>
    );
}
