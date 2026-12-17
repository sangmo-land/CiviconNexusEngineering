import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import SEOHead from '@/Components/SEOHead';
import { EMAIL, HOURS, MAPS_URL, OFFICE, PHONE, PHONE_HREF, PageHeader, PhoneIcon, WHATSAPP_URL, WhatsAppIcon } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, PageProps } from '@/types';

interface ContactProps extends PageProps {
    meta: Meta;
}

export default function Contact({ meta, flash }: ContactProps) {
    const { data, setData, post, processing, errors, reset } = useForm({ name: '', email: '', message: '' });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/contact', { preserveScroll: true, onSuccess: () => reset() });
    };

    return (
        <Layout>
            <SEOHead meta={meta} />
            <PageHeader
                kicker="Contact"
                title={<>Talk to an <em>engineer</em></>}
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
                description="The quickest way to reach us is a call or a WhatsApp message. We answer in English or French."
                image="/images/team-site.webp"
            />

            <section className="sec bg-tint">
                <div className="wrap detail-grid">
                    <div>
                        <div className="contact-tiles">
                            <a href={PHONE_HREF} className="contact-tile">
                                <span className="contact-tile-icon" style={{ background: 'var(--blue-soft)', color: 'var(--blue)' }}><PhoneIcon size={22} /></span>
                                <span><small>Call us</small><strong>{PHONE}</strong></span>
                            </a>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-tile">
                                <span className="contact-tile-icon" style={{ background: '#e3f6ea', color: '#178a46' }}><WhatsAppIcon size={22} /></span>
                                <span><small>Message us</small><strong>WhatsApp</strong></span>
                            </a>
                        </div>

                        <h2 className="h2 mt-14">Or send a <em>message</em></h2>
                        <p className="mt-3 muted">
                            For a price on a project, the <Link href="/quote-request" className="link">quote request form</Link> asks the right questions.
                        </p>

                        <form onSubmit={submit} className="form form-card mt-8">
                            {flash?.success && <p role="status" className="notice">{flash.success}</p>}
                            <div className="form-row">
                                <div className="field">
                                    <label htmlFor="name" className="label">Your name</label>
                                    <input id="name" className="input" value={data.name} onChange={(e) => setData('name', e.target.value)} autoComplete="name" required />
                                    {errors.name && <p className="field-error">{errors.name}</p>}
                                </div>
                                <div className="field">
                                    <label htmlFor="email" className="label">Email</label>
                                    <input id="email" type="email" className="input" value={data.email} onChange={(e) => setData('email', e.target.value)} autoComplete="email" required />
                                    {errors.email && <p className="field-error">{errors.email}</p>}
                                </div>
                            </div>
                            <div className="field">
                                <label htmlFor="message" className="label">Message</label>
                                <textarea id="message" rows={6} className="input" value={data.message} onChange={(e) => setData('message', e.target.value)} required />
                                {errors.message && <p className="field-error">{errors.message}</p>}
                            </div>
                            <div>
                                <button type="submit" disabled={processing} className="btn btn-primary">{processing ? 'Sending…' : 'Send message'}</button>
                            </div>
                        </form>
                    </div>

                    <aside className="detail-aside">
                        <div className="aside-box aside-dark">
                            <h2>Visit the office</h2>
                            <dl className="contact-list contact-list-dark">
                                <div><dt>Address</dt><dd><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{OFFICE}, Cameroon</a></dd></div>
                                <div><dt>Opening hours</dt>{HOURS.map(([d, h]) => <dd key={d}>{d}: {h}</dd>)}</div>
                                <div><dt>Phone and WhatsApp</dt><dd><a href={PHONE_HREF}>{PHONE}</a></dd></div>
                                <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
                            </dl>
                            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-orange btn-block mt-6">Open in Google Maps</a>
                        </div>
                    </aside>
                </div>
            </section>
        </Layout>
    );
}
