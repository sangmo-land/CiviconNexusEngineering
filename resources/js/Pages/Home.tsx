import { Link } from '@inertiajs/react';
import ProjectRow from '@/Components/ProjectRow';
import SEOHead from '@/Components/SEOHead';
import {
    Arrow,
    OFFICE,
    PHONE,
    PHONE_HREF,
    ReachUs,
    WHATSAPP_URL,
    WhatsAppIcon,
    cleanTitle,
    photosInOrder,
    storageUrl,
} from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, Project, Service } from '@/types';

interface HomeProps {
    meta: Meta;
    featuredServices: Service[];
    featuredProjects: Project[];
}

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const count = (n: number, noun: string) => `${WORDS[n] ?? n} ${noun}${n === 1 ? '' : 's'}`;

const steps = [
    ['Visit the plot', 'We look at the land, the access and the ground, and agree with you what you want to build.'],
    ['Design and calculate', 'Plans, then the reinforced-concrete structure and foundations, designed and checked by our engineers.'],
    ['Price it', 'A costed estimate of materials and labour, so you can plan your budget and build in phases if needed.'],
    ['Build and supervise', 'We build, or supervise your builders, and photograph the progress on site as the work goes up.'],
];

/* ------------------------------------------------------------------ intro */

function Intro({ projects }: { projects: Project[] }) {
    const live = projects.filter((p) => p.is_ongoing).length;

    // The most recent photo uploaded for each project — what the sites look like now.
    const latest = projects
        .map((p) => ({ project: p, image: photosInOrder(p).slice(-1)[0] }))
        .filter((x): x is { project: Project; image: NonNullable<typeof x.image> } => !!x.image)
        .slice(0, 3);

    return (
        <section className="intro" aria-labelledby="intro-title">
            <div className={`wrap ${latest.length ? 'intro-grid' : ''}`}>
                <div className="intro-copy">
                    <p className="kicker">Civil engineering and construction in Yaoundé</p>
                    <h1 id="intro-title" className="h1 mt-3">We design and build homes and apartment buildings.</h1>
                    <p className="lede">
                        Structural design, construction and site supervision from one team of civil engineers.
                        {live > 0 && <> Right now we have {count(live, 'building')} under construction around Yaoundé.</>}
                    </p>
                    <div className="intro-actions">
                        <Link href="/quote-request" className="btn btn-primary">Request a quote <Arrow /></Link>
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsAppIcon /> WhatsApp us</a>
                    </div>
                    <dl className="intro-facts">
                        <div><dt>Call</dt><dd><a href={PHONE_HREF} className="link">{PHONE}</a></dd></div>
                        <div><dt>Office</dt><dd>{OFFICE}</dd></div>
                        <div><dt>We speak</dt><dd>English and French</dd></div>
                    </dl>
                </div>

                {latest.length > 0 && (
                    <div>
                        <div className="mosaic" style={latest.length < 3 ? { gridTemplateColumns: latest.length === 1 ? '1fr' : '1fr 1fr', gridTemplateRows: '1fr' } : undefined}>
                            {latest.map(({ project, image }, i) => (
                                <figure key={image.id} className="mosaic-item">
                                    <Link href={`/projects/${project.slug}`} className="block h-full">
                                        <img
                                            src={storageUrl(image.image_path)}
                                            alt={image.caption ?? `${cleanTitle(project.title)}, ${project.location}`}
                                            fetchPriority={i === 0 ? 'high' : undefined}
                                            loading={i === 0 ? 'eager' : 'lazy'}
                                            decoding="async"
                                        />
                                    </Link>
                                    <figcaption>{cleanTitle(project.title)} · {project.location}</figcaption>
                                </figure>
                            ))}
                        </div>
                        <p className="mosaic-note">The latest photos from our sites.</p>
                    </div>
                )}
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ page */

export default function Home({ meta, featuredServices, featuredProjects }: HomeProps) {
    return (
        <Layout>
            <SEOHead meta={meta} />
            <Intro projects={featuredProjects} />

            {featuredProjects.length > 0 && (
                <section className="sec sec-white rule" aria-labelledby="work-title">
                    <div className="wrap">
                        <div className="sec-head">
                            <div>
                                <h2 id="work-title" className="h2">Our buildings</h2>
                                <p>Each project with its client, our role and the photos we took on site, in the order the building went up.</p>
                            </div>
                            <Link href="/projects" className="link-more">All projects <Arrow size={16} /></Link>
                        </div>
                        {featuredProjects.map((p) => <ProjectRow key={p.id} project={p} />)}
                    </div>
                </section>
            )}

            <section className="sec rule" aria-labelledby="services-title">
                <div className="wrap svc-layout">
                    <div>
                        <h2 id="services-title" className="h2">What we do</h2>
                        <p className="mt-3 muted">
                            We can take a project from the empty plot to the finished building, or handle one part of it — the structural design, the foundations or the supervision.
                        </p>
                        <p className="mt-6"><Link href="/services" className="link-more">All services <Arrow size={16} /></Link></p>
                        <p className="mt-2"><Link href="/plans" className="link-more">Ready-made house plans <Arrow size={16} /></Link></p>
                    </div>
                    {featuredServices.length > 0 && (
                        <ul className="svc-list">
                            {featuredServices.map((s) => (
                                <li key={s.id}>
                                    <Link href={`/services/${s.slug}`}>
                                        <h3>{s.title}</h3>
                                        <p>{s.short_description}</p>
                                        <Arrow size={20} />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </section>

            <section className="sec sec-alt" aria-labelledby="steps-title">
                <div className="wrap">
                    <div className="sec-head">
                        <div>
                            <h2 id="steps-title" className="h2">How a building project runs</h2>
                            <p>The usual order of work for a house or apartment building. You can bring us in at any step.</p>
                        </div>
                    </div>
                    <ol className="steps">
                        {steps.map(([t, d]) => (
                            <li key={t}>
                                <h3>{t}</h3>
                                <p>{d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <ReachUs />
        </Layout>
    );
}
