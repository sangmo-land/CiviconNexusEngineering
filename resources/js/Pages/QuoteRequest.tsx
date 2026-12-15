import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import SEOHead from '@/Components/SEOHead';
import { PHONE, PHONE_HREF, PageHeader, WHATSAPP_URL, WhatsAppIcon } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, PageProps } from '@/types';

interface QuoteRequestProps extends PageProps {
    meta: Meta;
}

const projectTypes = [
    'New house or villa',
    'Apartment building',
    'Commercial building',
    'Extension or renovation',
    'Structural design only',
    'Site supervision only',
    'House plan',
    'Road or civil works',
    'Something else',
];

const budgets = [
    'Under 15 million FCFA',
    '15 – 40 million FCFA',
    '40 – 100 million FCFA',
    '100 – 250 million FCFA',
    'Over 250 million FCFA',
    'Not sure yet',
];

const next = [
    ['We read your request', 'An engineer goes through what you sent, including any drawings or photos.'],
    ['We call you', 'To understand the plot, the scope and your timing, and arrange a site visit if needed.'],
    ['You get a costed quote', 'Itemised, so you can compare it and plan the work in phases.'],
];

function Choices({ name, options, value, onChange, required }: { name: string; options: string[]; value: string; onChange: (v: string) => void; required?: boolean }) {
    return (
        <div className="choices">
            {options.map((o) => (
                <label key={o} className="choice">
                    <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} required={required} />
                    <span>{o}</span>
                </label>
            ))}
        </div>
    );
}

export default function QuoteRequest({ meta, flash }: QuoteRequestProps) {
    const { data, setData, post, processing, errors, reset, progress } = useForm({
        name: '',
        phone: '',
        email: '',
        city: '',
        project_type: '',
        budget: '',
        message: '',
        attachment: null as File | null,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/quote-request', { forceFormData: true, preserveScroll: true, onSuccess: () => reset() });
    };

    return (
        <Layout>
            <SEOHead meta={meta} />
            <PageHeader
                title="Request a quote"
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Request a quote' }]}
                description="Tell us what you want to build and where. Only your name, phone number and project type are required — the rest helps us price it accurately."
            />

            <section className="sec bg-paper">
                <div className="wrap detail-grid">
                    <form onSubmit={submit} className="form form-card">
                        {flash?.success && <p role="status" className="notice">{flash.success}</p>}

                        <fieldset>
                            <legend>What are you planning?</legend>
                            <Choices name="project_type" options={projectTypes} value={data.project_type} onChange={(v) => setData('project_type', v)} required />
                            {errors.project_type && <p className="field-error">{errors.project_type}</p>}
                        </fieldset>

                        <fieldset>
                            <legend>Where is the plot?</legend>
                            <div className="field">
                                <label htmlFor="city" className="label">Town or neighbourhood <small>(optional)</small></label>
                                <input id="city" className="input" value={data.city} onChange={(e) => setData('city', e.target.value)} placeholder="e.g. Odza, Yaoundé" autoComplete="address-level2" />
                                {errors.city && <p className="field-error">{errors.city}</p>}
                            </div>
                        </fieldset>

                        <fieldset>
                            <legend>Rough budget <small className="muted" style={{ fontWeight: 400, fontSize: '0.95rem' }}>(optional)</small></legend>
                            <Choices name="budget" options={budgets} value={data.budget} onChange={(v) => setData('budget', v)} />
                            {errors.budget && <p className="field-error">{errors.budget}</p>}
                        </fieldset>

                        <fieldset>
                            <legend>Details</legend>
                            <div className="field">
                                <label htmlFor="message" className="label">Describe the project <small>(optional)</small></label>
                                <textarea id="message" rows={5} className="input" value={data.message} onChange={(e) => setData('message', e.target.value)} placeholder="Plot size, number of floors, when you want to start…" />
                                {errors.message && <p className="field-error">{errors.message}</p>}
                            </div>
                            <div className="field">
                                <span className="label" id="file-label">Drawings, plot plan or photos <small>(optional, one file up to 10 MB)</small></span>
                                <label className="file">
                                    <input
                                        type="file"
                                        aria-labelledby="file-label"
                                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip"
                                        onChange={(e) => setData('attachment', e.target.files?.[0] ?? null)}
                                    />
                                    <strong>{data.attachment ? data.attachment.name : 'Choose a file'}</strong>
                                    <span className="small muted">PDF, Word, JPG, PNG or ZIP</span>
                                </label>
                                {errors.attachment && <p className="field-error">{errors.attachment}</p>}
                                {progress && (
                                    <div className="progress" role="progressbar" aria-label="Upload progress" aria-valuenow={progress.percentage} aria-valuemin={0} aria-valuemax={100}>
                                        <div style={{ width: `${progress.percentage}%` }} />
                                    </div>
                                )}
                            </div>
                        </fieldset>

                        <fieldset>
                            <legend>How do we reach you?</legend>
                            <div className="form-row">
                                <div className="field">
                                    <label htmlFor="name" className="label">Your name</label>
                                    <input id="name" className="input" value={data.name} onChange={(e) => setData('name', e.target.value)} autoComplete="name" required />
                                    {errors.name && <p className="field-error">{errors.name}</p>}
                                </div>
                                <div className="field">
                                    <label htmlFor="phone" className="label">Phone or WhatsApp number</label>
                                    <input id="phone" type="tel" className="input" value={data.phone} onChange={(e) => setData('phone', e.target.value)} placeholder="+237 6XX XXX XXX" autoComplete="tel" required />
                                    {errors.phone && <p className="field-error">{errors.phone}</p>}
                                </div>
                            </div>
                            <div className="field">
                                <label htmlFor="email" className="label">Email <small>(optional)</small></label>
                                <input id="email" type="email" className="input" value={data.email} onChange={(e) => setData('email', e.target.value)} autoComplete="email" />
                                {errors.email && <p className="field-error">{errors.email}</p>}
                            </div>
                        </fieldset>

                        <div>
                            <button type="submit" disabled={processing} className="btn btn-primary" style={{ minWidth: '14rem' }}>
                                {processing ? 'Sending…' : 'Send my request'}
                            </button>
                        </div>
                    </form>

                    <aside className="detail-aside">
                        <div className="aside-box">
                            <h2>What happens next</h2>
                            <ol className="mt-4 grid gap-4">
                                {next.map(([t, d], i) => (
                                    <li key={t} className="grid grid-cols-[2rem_1fr] gap-3">
                                        <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink text-sm font-bold">{i + 1}</span>
                                        <div>
                                            <h3 className="font-semibold">{t}</h3>
                                            <p className="small muted mt-1">{d}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <div className="aside-box">
                            <h2>Rather talk it through?</h2>
                            <a href={PHONE_HREF} className="btn btn-line btn-block mt-4">{PHONE}</a>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-block mt-2"><WhatsAppIcon /> WhatsApp</a>
                        </div>
                    </aside>
                </div>
            </section>
        </Layout>
    );
}
