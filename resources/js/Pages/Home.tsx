import { Link } from '@inertiajs/react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import SEOHead from '@/Components/SEOHead';
import { Arrow, CTA, Media, Reveal, WHATSAPP_URL, WhatsAppIcon, storageUrl } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, Project, ProjectImage, Service } from '@/types';

const ProcessReel = lazy(() => import('@/Components/reel/ProcessReel'));

interface HomeProps {
    meta: Meta;
    featuredServices: Service[];
    featuredProjects: Project[];
}

const fallbackServices = [
    { title: 'Structural engineering', description: 'Reinforced-concrete design for homes, apartment buildings and commercial projects.' },
    { title: 'Construction management', description: 'Planning, coordination and on-site supervision throughout the build.' },
    { title: 'Site planning', description: 'Understand your plot and establish a site layout before construction begins.' },
];

type Shot = { image: ProjectImage; project: Project };

function statusText(p: Project) {
    if (p.is_ongoing) return p.start_year ? `Ongoing · since ${p.start_year}` : 'Ongoing';
    if (p.start_year && p.completion_year) return `Completed · ${p.start_year}–${p.completion_year}`;
    return p.completion_year ? `Completed · ${p.completion_year}` : '';
}

/** Spread picks across projects: each project's 2nd photo, then each project's 3rd, … */
function interleave(projects: Project[], from: number, limit: number): Shot[] {
    const out: Shot[] = [];
    const longest = Math.max(0, ...projects.map((p) => p.images?.length ?? 0));
    for (let i = from; i < longest && out.length < limit; i++) {
        for (const p of projects) {
            if (p.images?.[i] && out.length < limit) out.push({ image: p.images[i], project: p });
        }
    }
    return out;
}

/* ------------------------------------------------------------------ hero */

function Hero({ projects }: { projects: Project[] }) {
    const project = projects.find((item) => item.images?.length);
    const cover = project?.images[0];
    const coverUrl = storageUrl(cover?.image_path);
    const [failedUrl, setFailedUrl] = useState('');
    const showProject = project && coverUrl && coverUrl !== failedUrl;

    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero-image">
                {showProject ? (
                    <img key={coverUrl} src={coverUrl} alt={cover?.caption ?? project.title} fetchPriority="high" onError={() => setFailedUrl(coverUrl)} />
                ) : (
                    <picture>
                        <source media="(max-width: 40rem)" srcSet="/images/infrastructure-hero-small.webp" />
                        <img src="/images/infrastructure-hero.webp" alt="Cable-stayed bridge at sunset" fetchPriority="high" />
                    </picture>
                )}
            </div>
            <div className="wrap hero-inner">
                <div className="hero-copy">
                    <p className="eyebrow">Civil engineering &amp; construction</p>
                    <h1 id="hero-title" className="hero-title">
                        Built on sound <em>engineering.</em>
                    </h1>
                    <p className="hero-lede">
                        We design and build homes, apartment buildings and commercial spaces in Yaoundé and across Cameroon.
                    </p>
                    <div className="hero-actions">
                        <Link className="btn btn-signal" href="/quote-request">Request a quote</Link>
                        <Link className="btn btn-ghost on-dark" href="/projects">View our projects</Link>
                    </div>
                    <a className="hero-wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon size={17} /> WhatsApp · English or French
                    </a>
                </div>
                {showProject && (
                    <Link href={`/projects/${project.slug}`} className="hero-caption">
                        <span>{project.title}</span>
                        <small>{project.location}</small>
                    </Link>
                )}
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ projects */

function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
    const cover = project.images?.[0];
    const status = statusText(project);
    return (
        <Link href={`/projects/${project.slug}`} className={`pcard ${wide ? 'pcard-wide' : ''}`}>
            <Media src={storageUrl(cover?.image_path)} alt={cover?.caption ?? project.title} ratio={wide ? '16 / 10' : '4 / 3'}>
                {status && <span className={`badge ${project.is_ongoing ? 'badge-live' : ''}`}>{project.is_ongoing && <span className="live-dot" />}{status}</span>}
            </Media>
            <div className="pcard-body">
                <p className="pcard-meta">{project.project_type} · {project.location}</p>
                <h3>{project.title}</h3>
                <dl className="pcard-facts">
                    {project.client && (<><dt>Client</dt><dd>{project.client}</dd></>)}
                    {project.role && (<><dt>Our role</dt><dd>{project.role}</dd></>)}
                </dl>
                <span className="pcard-link">
                    View project{project.images?.length ? ` · ${project.images.length} photos` : ''} <Arrow size={16} />
                </span>
            </div>
        </Link>
    );
}

function Projects({ projects }: { projects: Project[] }) {
    const [first, ...rest] = projects;
    return (
        <section className="sec" aria-labelledby="work-title">
            <div className="wrap">
                <div className="sec-head">
                    <div>
                        <p className="eyebrow">Portfolio</p>
                        <h2 id="work-title" className="h-sec">Selected projects</h2>
                    </div>
                    <Link href="/projects" className="link-arrow">All projects <Arrow size={16} /></Link>
                </div>
                <Reveal><ProjectCard project={first} wide /></Reveal>
                {rest.length > 0 && (
                    <div className="pgrid mt-6">
                        {rest.map((p, i) => <Reveal key={p.id} delay={i * 0.06}><ProjectCard project={p} /></Reveal>)}
                    </div>
                )}
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ site photos */

function SitePhotos({ projects }: { projects: Project[] }) {
    const shots = interleave(projects.filter((p) => p.images?.length), 1, 16);
    const strip = useRef<HTMLDivElement>(null);
    if (shots.length < 3) return null;

    const scroll = (dir: number) => {
        const el = strip.current;
        if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
    };

    return (
        <section className="sec sec-tint" aria-labelledby="photos-title">
            <div className="wrap">
                <div className="sec-head">
                    <div>
                        <p className="eyebrow">From our sites</p>
                        <h2 id="photos-title" className="h-sec">Work in progress, photographed by our team</h2>
                    </div>
                    <div className="strip-btns">
                        <button type="button" onClick={() => scroll(-1)} aria-label="Previous photos"><Arrow className="rotate-180" /></button>
                        <button type="button" onClick={() => scroll(1)} aria-label="Next photos"><Arrow /></button>
                    </div>
                </div>
            </div>
            <div className="strip" ref={strip}>
                {shots.map((s) => (
                    <Link key={s.image.id} href={`/projects/${s.project.slug}`} className="strip-item">
                        <img src={storageUrl(s.image.image_path)} alt={s.image.caption ?? `${s.project.title}, ${s.project.location}`} loading="lazy" decoding="async" />
                        <span>{s.image.caption ?? s.project.title}<small>{s.project.location}</small></span>
                    </Link>
                ))}
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ services */

function Services({ services }: { services: { title: string; description: string; href: string }[] }) {
    return (
        <section className="sec home-services" aria-labelledby="services-title">
            <div className="wrap">
                <div className="sec-head">
                    <div>
                        <p className="eyebrow">Our services</p>
                        <h2 id="services-title" className="h-sec">From design to site</h2>
                    </div>
                    <Link href="/services" className="link-arrow">All services <Arrow size={16} /></Link>
                </div>
                <div className="svc-grid home-svc-grid">
                    {services.map((s, i) => (
                        <Reveal key={s.href + s.title} delay={(i % 3) * 0.06}>
                            <Link href={s.href} className="svc">
                                <h3>{s.title}</h3>
                                <p>{s.description}</p>
                                <span className="pcard-link">Learn more <Arrow size={16} /></span>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

function HousePlans() {
    return (
        <section className="home-plans" aria-labelledby="home-plans-title">
            <div className="wrap home-plans-inner">
                <div>
                    <p className="eyebrow">House plans</p>
                    <h2 id="home-plans-title" className="h-sec">Find a plan for your home</h2>
                    <p className="lede mt-4">Compare residential designs, from bedroom counts to floor area and number of storeys.</p>
                </div>
                <Link href="/plans" className="btn btn-ink">Browse house plans</Link>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ process (Remotion) */

function Process() {
    const ref = useRef<HTMLElement>(null);
    const [show, setShow] = useState(false);

    // Only fetch the Remotion bundle when the section approaches the viewport.
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: '400px' });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <section ref={ref} className="sec sec-tint" aria-labelledby="process-title">
            <div className="wrap">
                <div className="sec-head">
                    <div>
                        <p className="eyebrow">How we work</p>
                        <h2 id="process-title" className="h-sec">One team from the survey to the finished building</h2>
                    </div>
                </div>
                {show ? (
                    <Suspense fallback={<div className="reel-skeleton" />}>
                        <ProcessReel />
                    </Suspense>
                ) : <div className="reel-skeleton" />}
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ page */

export default function Home({ meta, featuredServices, featuredProjects }: HomeProps) {
    const services = featuredServices.length
        ? featuredServices.map((s) => ({ title: s.title, description: s.short_description, href: `/services/${s.slug}` }))
        : fallbackServices.map((s) => ({ ...s, href: '/services' }));

    return (
        <Layout>
            <SEOHead meta={meta} />
            <Hero projects={featuredProjects} />
            <Services services={services} />
            {featuredProjects.length > 0 && <Projects projects={featuredProjects} />}
            <SitePhotos projects={featuredProjects} />
            <Process />
            <HousePlans />
            <CTA />
        </Layout>
    );
}
