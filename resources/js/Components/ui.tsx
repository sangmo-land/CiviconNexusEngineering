import { Link } from '@inertiajs/react';
import { useState, type ElementType, type ReactNode } from 'react';
import type { PaginatedData, Project } from '@/types';

/* ================================================================ company facts */

export const COMPANY = 'Civicon Nexus Engineering';
export const PHONE = '+237 678 626 645';
export const PHONE_HREF = 'tel:+237678626645';
export const EMAIL = 'support@civiconnexusengineering.com';
export const OFFICE = 'Rond Point Express, Yaoundé';
export const HOURS = [
    ['Monday – Friday', '08:00 – 18:00'],
    ['Saturday', '09:00 – 14:00'],
] as const;
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rond Point Express, Yaoundé, Cameroon');

export const WHATSAPP_URL = `https://wa.me/237678626645?text=${encodeURIComponent(
    "Hello Civicon Nexus Engineering, I'd like to talk about a project.\n\nBonjour Civicon Nexus Engineering, j'aimerais parler d'un projet.",
)}`;

/* ================================================================ icons */

export function Arrow({ className = '', size = 18 }: { className?: string; size?: number }) {
    return (
        <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function PhoneIcon({ size = 18 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" strokeLinejoin="round" />
        </svg>
    );
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

const icon = (d: ReactNode) =>
    function Icon({ size = 24 }: { size?: number }) {
        return (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {d}
            </svg>
        );
    };

/** Structural design: a column-and-beam frame. */
export const FrameIcon = icon(<><path d="M4 21V4M20 21V4M4 8h16M4 14h16" /><path d="M4 8l6 6M20 8l-6 6" /></>);
/** Foundations: a footing below ground level. */
export const FoundationIcon = icon(<><path d="M2 12h20" strokeDasharray="2 2.5" /><path d="M10 3v12M14 3v12" /><path d="M6 15h12v5H6z" /></>);
/** Construction: a tower crane. */
export const CraneIcon = icon(<><path d="M6 21V3M3 21h6M6 5h15M6 3l4 2M17 5v5" /><path d="M15.5 10h3v2.5h-3z" /></>);
/** Supervision: a checked clipboard. */
export const ClipboardIcon = icon(<><path d="M9 4h6v3H9z" /><path d="M15 5h3v16H6V5h3" /><path d="M9 13l2 2 4-4" /></>);
/** Site planning: a location pin. */
export const PinIcon = icon(<><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>);
/** Roads and bridges: an arch bridge. */
export const BridgeIcon = icon(<><path d="M2 8h20M4 8v12M20 8v12" /><path d="M4 18a8 8 0 0 1 16 0" /></>);
/** House plans: a floor plan. */
export const PlanIcon = icon(<><path d="M3 3h18v18H3z" /><path d="M3 10h8v11M11 14h10M15 3v7" /></>);

/** Services are named in the admin; pick a line icon from the words in the title. */
export function ServiceIcon({ title, size = 24 }: { title: string; size?: number }) {
    const t = title.toLowerCase();
    // Order matters: "construction" contains "struct", "site planning" contains "plan".
    const rules: [RegExp, typeof FrameIcon][] = [
        [/found/, FoundationIcon],
        [/road|bridge|route|pont/, BridgeIcon],
        [/site|plann|survey|topo/, PinIcon],
        [/construct|manag|build|supervis/, CraneIcon],
        [/struct|calcul/, FrameIcon],
        [/plan|draw|archi|design/, PlanIcon],
    ];
    const Icon = rules.find(([re]) => re.test(t))?.[1] ?? ClipboardIcon;
    return <Icon size={size} />;
}

/* ================================================================ helpers */

/**
 * Public URL for an uploaded file. Always /storage — the /img/{preset} resizer
 * does not work in production.
 */
export function storageUrl(path: string | null | undefined) {
    if (!path) return '';
    if (path.startsWith('http') || path.startsWith('/')) return path;
    return `/storage/${path}`;
}

export function formatDate(value: string, month: 'short' | 'long' = 'long') {
    return new Date(value).toLocaleDateString('en-GB', { year: 'numeric', month, day: 'numeric' });
}

/** Titles are typed in the admin and sometimes end with a full stop. */
export function cleanTitle(title: string) {
    return title.trim().replace(/\.$/, '');
}

export function projectStatus(p: Project) {
    if (p.is_ongoing) return { live: true, text: 'Under construction' };
    if (p.completion_year) return { live: false, text: `Completed ${p.completion_year}` };
    return { live: false, text: 'Completed' };
}

/** Photos in the order they were uploaded, i.e. the order the building went up. */
export function photosInOrder(p: Project) {
    return [...(p.images ?? [])].sort((a, b) => a.id - b.id);
}

/* ================================================================ layout pieces */

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
    return (
        <nav aria-label="Breadcrumb" className="crumbs">
            {items.map((item, i) => (
                <span key={item.label} className="contents">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
                </span>
            ))}
        </nav>
    );
}

/**
 * Dark page header that every inner page opens with; the site header sits over it.
 * `image` puts a darkened photo behind the title.
 */
export function PageHeader({
    title,
    description,
    crumbs,
    kicker,
    label,
    image,
    children,
}: {
    title: ReactNode;
    description?: ReactNode;
    crumbs?: { label: string; href?: string }[];
    kicker?: string;
    /** Older name for `kicker`, still used by the Site Work pages. */
    label?: string;
    image?: string;
    children?: ReactNode;
}) {
    const eyebrow = kicker ?? label;
    return (
        <header className="phead">
            {image && (
                <>
                    <div className="phead-media" aria-hidden="true"><img src={image} alt="" /></div>
                    <div className="phead-shade" aria-hidden="true" />
                </>
            )}
            <div className="wrap">
                {crumbs && <Crumbs items={crumbs} />}
                {eyebrow && <p className="kicker">{eyebrow}</p>}
                <h1 className="h1">{title}</h1>
                {description && <p className="lede">{description}</p>}
                {children}
            </div>
        </header>
    );
}

/** Plain wrapper. The public site doesn't animate content in; kept for Site Work. */
export function Reveal({ children, className, as: Tag = 'div' }: { children: ReactNode; className?: string; as?: ElementType; delay?: number }) {
    return <Tag className={className}>{children}</Tag>;
}

/* ================================================================ media */

export function Media({
    src,
    alt = '',
    className = '',
    ratio = '4 / 3',
    eager = false,
    children,
}: {
    src?: string;
    alt?: string;
    className?: string;
    ratio?: string;
    eager?: boolean;
    children?: ReactNode;
}) {
    const [failed, setFailed] = useState(false);
    return (
        <div className={`media ${className}`} style={{ aspectRatio: ratio }}>
            {src && !failed ? (
                <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
            ) : (
                <div className="media-empty" aria-hidden="true">
                    <img src="/images/logo.png" alt="" width={48} height={52} />
                </div>
            )}
            {children}
        </div>
    );
}

/* ================================================================ project facts */

/** The record for one project: client, role, location, dates, status. All from the admin. */
export function ProjectFacts({ project }: { project: Project }) {
    const status = projectStatus(project);
    const rows: [string, ReactNode][] = [];
    if (project.client) rows.push(['Client', project.client]);
    if (project.role) rows.push(['Our role', project.role]);
    if (project.location) rows.push(['Location', project.location]);
    if (project.start_year) rows.push(['Started', project.start_year]);
    rows.push(['Status', <span className={`tag ${status.live ? 'tag-live' : 'tag-done'}`}>{status.text}</span>]);

    return (
        <dl className="facts">
            {rows.map(([label, value]) => (
                <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}

/* ================================================================ get in touch */

/** Closing contact block (dark) used at the foot of every public page. */
export function ReachUs({
    title = 'Tell us about your plot.',
    text = 'Tell us where your plot is, what you want to build and when. An engineer will answer, in English or French.',
}: {
    title?: string;
    text?: string;
}) {
    return (
        <section className="talk sec" aria-labelledby="talk-title">
            <div className="wrap talk-grid">
                <div>
                    <p className="kicker">Start your project</p>
                    <h2 id="talk-title" className="talk-title">{title}</h2>
                    <p className="talk-text">{text}</p>
                    <a href={PHONE_HREF} className="talk-phone">{PHONE}</a>
                    <div className="talk-actions">
                        <Link href="/quote-request" className="btn btn-orange">Request a quote <Arrow /></Link>
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><WhatsAppIcon /> WhatsApp us</a>
                    </div>
                </div>
                <dl className="talk-details">
                    <dt>Office</dt>
                    <dd><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{OFFICE}</a></dd>
                    <dt>Email</dt>
                    <dd><a href={`mailto:${EMAIL}`}>{EMAIL.split('@')[0]}@<wbr />{EMAIL.split('@')[1]}</a></dd>
                    <dt>Hours</dt>
                    <dd>{HOURS.map(([d, h]) => <span key={d} className="block">{d}: {h}</span>)}</dd>
                </dl>
            </div>
        </section>
    );
}

/* ================================================================ pagination */

export function Pagination<T>({ data, label }: { data: PaginatedData<T>; label: string }) {
    if (data.last_page <= 1) return null;
    const clean = (s: string) => s.replace(/&laquo;|&raquo;/g, '').replace(/<[^>]+>/g, '').trim();
    return (
        <nav className="pager" aria-label={`${label} pages`}>
            {data.links.map((link, i) => {
                const text = clean(link.label);
                const display = text === 'Previous' ? '←' : text === 'Next' ? '→' : text;
                const aria = text === 'Previous' || text === 'Next' ? `${text} page` : `Page ${text}`;
                return link.url ? (
                    <Link key={i} href={link.url} aria-label={aria} aria-current={link.active ? 'page' : undefined}>
                        {display}
                    </Link>
                ) : (
                    <span key={i} aria-hidden="true">{display}</span>
                );
            })}
        </nav>
    );
}
