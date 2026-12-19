import { Link, router, usePage } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Arrow, COMPANY, EMAIL, HOURS, MAPS_URL, OFFICE, PHONE, PHONE_HREF, WHATSAPP_URL, WhatsAppIcon } from '@/Components/ui';

const nav = [
    { href: '/projects', label: 'Projects' },
    { href: '/services', label: 'Services' },
    { href: '/plans', label: 'House plans' },
    { href: '/blog', label: 'Advice' },
    { href: '/contact', label: 'Contact' },
];

function current(path: string, href: string) {
    if (href === '/') return path === '/' ? ('page' as const) : undefined;
    if (path === href) return 'page' as const;
    if (path.startsWith(href + '/')) return 'location' as const;
    return undefined;
}

export default function Layout({ children }: { children: ReactNode }) {
    const { url, component, props } = usePage<{ siteVisits?: number | null; isAdmin?: boolean }>();
    const path = url.split('?')[0];
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);

    // Every public page opens on a dark hero or page header, so the header sits
    // transparently over it and turns white once the page scrolls. The internal
    // Site Work screens (apart from their index) keep a white header in the flow.
    const overlay = !component.startsWith('SiteWork/') || component === 'SiteWork/Index';

    // One highlight glides between the nav links under the pointer and rests on
    // the current page's link when the pointer leaves.
    const navRef = useRef<HTMLElement>(null);
    const [glide, setGlide] = useState({ x: 0, w: 0, show: false });
    const hovered = useRef<HTMLElement | null>(null);
    const placeHighlight = useCallback(() => {
        const target = hovered.current ?? navRef.current?.querySelector<HTMLElement>('a[aria-current]') ?? null;
        setGlide((g) => (target ? { x: target.offsetLeft, w: target.offsetWidth, show: true } : { ...g, show: false }));
    }, []);
    const moveHighlight = (el: HTMLElement | null) => {
        hovered.current = el;
        placeHighlight();
    };
    // Appear in place on page load; only slide once the pointer moves it.
    const [glideReady, setGlideReady] = useState(false);
    useEffect(() => {
        const id = requestAnimationFrame(() => requestAnimationFrame(() => setGlideReady(true)));
        return () => cancelAnimationFrame(id);
    }, []);
    useEffect(() => {
        hovered.current = null;
        placeHighlight();
        // Link widths change once the web font loads and when the window resizes.
        document.fonts?.ready.then(placeHighlight);
        window.addEventListener('resize', placeHighlight);
        return () => window.removeEventListener('resize', placeHighlight);
    }, [path, placeHighlight]);

    useEffect(() => router.on('navigate', () => setOpen(false)), []);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 48);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>

            <header
                className={`hdr ${overlay ? 'hdr-overlay' : ''}`}
                data-solid={!overlay || scrolled || open}
                onKeyDown={(e) => {
                    if (e.key === 'Escape' && open) {
                        setOpen(false);
                        menuButton.current?.focus();
                    }
                }}
            >
                <div className="hdr-shell">
                    <div className="hdr-bar">
                        <Link href="/" className="brand" aria-label={`${COMPANY}, home`}>
                            <img src="/images/logo.png" alt="" width={40} height={44} />
                            <span>
                                <span className="brand-name">Civicon Nexus</span>
                                <span className="brand-sub">Engineering &amp; Construction</span>
                            </span>
                        </Link>

                        <nav className="nav" aria-label="Main" ref={navRef} onMouseLeave={() => moveHighlight(null)}>
                            <span
                                className={`nav-glide${glideReady ? '' : ' is-static'}`}
                                aria-hidden="true"
                                style={{ transform: `translateX(${glide.x}px)`, width: glide.w, opacity: glide.show ? 1 : 0 }}
                            />
                            {nav.map((l) => (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    aria-current={current(path, l.href)}
                                    onMouseEnter={(e) => moveHighlight(e.currentTarget)}
                                    onFocus={(e) => moveHighlight(e.currentTarget)}
                                    onBlur={() => moveHighlight(null)}
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </nav>

                        {props.isAdmin && <a href="/admin" className="hdr-admin">Admin</a>}
                        <Link href="/quote-request" className="hdr-cta">Get a quote <Arrow size={15} /></Link>

                        <button
                            ref={menuButton}
                            type="button"
                            className="menu-btn"
                            aria-expanded={open}
                            aria-controls="menu"
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            onClick={() => setOpen((v) => !v)}
                        >
                            <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
                        </button>
                    </div>

                    <div id="menu" className="menu" hidden={!open}>
                        <ul>
                            {[{ href: '/', label: 'Home' }, ...nav].map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} aria-current={current(path, l.href)}>{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                        <div className="menu-contact">
                            <Link href="/quote-request" className="hdr-cta">Request a quote <Arrow size={15} /></Link>
                        </div>
                    </div>
                </div>
            </header>

            <main id="main" tabIndex={-1} className="outline-none">{children}</main>

            <footer className="ftr">
                <div className="wrap ftr-grid">
                    <div>
                        <Link href="/" className="ftr-brand">
                            <img src="/images/logo.png" alt="" width={42} height={46} />
                            {COMPANY}
                        </Link>
                        <p className="mt-4 max-w-xs">
                            Civil engineers designing and building in Yaoundé and across Cameroon.
                        </p>
                        <p className="mt-2 max-w-xs" lang="fr">
                            Bureau d’études et entreprise de construction à Yaoundé.
                        </p>
                    </div>

                    <div>
                        <h2>Site</h2>
                        <ul>
                            {nav.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
                            <li><Link href="/quote-request">Request a quote</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h2>Office</h2>
                        <address>
                            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{OFFICE}<br />Cameroon</a>
                            <span>{HOURS.map(([d, h]) => <span key={d} className="block">{d}: {h}</span>)}</span>
                        </address>
                    </div>

                    <div>
                        <h2>Contact</h2>
                        <address>
                            <a href={PHONE_HREF}>{PHONE}</a>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                            <a href={`mailto:${EMAIL}`}>{EMAIL.split('@')[0]}@<wbr />{EMAIL.split('@')[1]}</a>
                        </address>
                    </div>
                </div>
                <div className="wrap ftr-base">
                    <div>
                        <span>© {new Date().getFullYear()} {COMPANY}</span>
                        {props.siteVisits ? (
                            <span className="ftr-visits">
                                <strong>{props.siteVisits.toLocaleString('en-US')}</strong> site visits
                            </span>
                        ) : null}
                        <span className="ftr-staff">
                            <Link href="/site-work">Site work log</Link>
                            <a href="/admin" className="ftr-admin">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                    <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                </svg>
                                Admin
                            </a>
                        </span>
                    </div>
                </div>
            </footer>

            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wa-fab" aria-label="Message us on WhatsApp">
                <WhatsAppIcon /> <span>WhatsApp</span>
            </a>
        </>
    );
}
