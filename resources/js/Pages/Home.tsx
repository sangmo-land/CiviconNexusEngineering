import { Link } from '@inertiajs/react';
import ProjectCard from '@/Components/ProjectCard';
import SEOHead from '@/Components/SEOHead';
import {
    Arrow,
    ClipboardIcon,
    CraneIcon,
    FoundationIcon,
    FrameIcon,
    PHONE,
    PHONE_HREF,
    ReachUs,
    cleanTitle,
    photosInOrder,
    storageUrl,
} from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, Project, ProjectImage, Service } from '@/types';

interface HomeProps {
    meta: Meta;
    featuredServices: Service[];
    featuredProjects: Project[];
}

const capabilities = [
    { Icon: FrameIcon, title: 'Structural design', text: 'Reinforced-concrete frames calculated for your building and your site.' },
    { Icon: FoundationIcon, title: 'Foundations', text: 'Foundation design matched to the ground conditions on your plot.' },
    { Icon: CraneIcon, title: 'Construction', text: 'We build the structure with our own site team.' },
    { Icon: ClipboardIcon, title: 'Supervision', text: 'Planning, coordination and quality checks through the build.' },
];

const steps = [
    ['Site visit', 'We see the plot, the access and the ground, and agree with you what you want to build.'],
    ['Design', 'Plans, 3D renders and the structural calculations for the frame and foundations.'],
    ['Quote', 'A costed estimate of materials and labour, so you can plan your budget and phases.'],
    ['Build', 'We build or supervise the works, and photograph progress on site as it goes up.'],
];

/** Spread across projects: the latest photo of each, then the one before, … */
function latestSitePhotos(projects: Project[], limit: number) {
    const lists = projects.map((p) => photosInOrder(p).slice(1).reverse());
    const out: { image: ProjectImage; project: Project }[] = [];
    for (let i = 0; out.length < limit && lists.some((l) => l[i]); i++) {
        lists.forEach((l, k) => { if (l[i] && out.length < limit) out.push({ image: l[i], project: projects[k] }); });
    }
    return out;
}

export default function Home({ meta, featuredServices, featuredProjects }: HomeProps) {
    const live = featuredProjects.filter((p) => p.is_ongoing).length;
    const sitePhotos = latestSitePhotos(featuredProjects, 6);

    return (
        <Layout>
            <SEOHead meta={meta} />

            {/* ---------------------------------------------------------- hero */}
            <section className="hero" aria-labelledby="hero-title">
                <div className="hero-media">
                    <picture>
                        <source media="(max-width: 48rem)" srcSet="/images/hero-mbalgong-sm.webp" />
                        <img src="/images/hero-mbalgong.webp" alt="Design render of a four-storey apartment building in Mbalgong, Yaoundé" fetchPriority="high" />
                    </picture>
                </div>
                <div className="wrap hero-inner">
                    <p className="kicker">Civil engineering &amp; construction · Yaoundé</p>
                    <h1 id="hero-title">Design and construction of homes and apartment buildings</h1>
                    <p className="lede">
                        One team of civil engineers for the plans, the structural calculations and the construction — from the empty plot to the finished building.
                    </p>
                    <div className="hero-actions">
                        <Link href="/quote-request" className="btn btn-primary">Request a quote <Arrow /></Link>
                        <Link href="/projects" className="btn btn-line-light">See our projects</Link>
                    </div>
                    <div className="hero-foot">
                        <span>Call or WhatsApp <a href={PHONE_HREF}>{PHONE}</a> · English and French</span>
                        <span>Pictured: G+3 apartment building, Mbalgong — our design, completed 2025</span>
                    </div>
                </div>
            </section>

            {/* ---------------------------------------------------------- capabilities */}
            <section className="caps" aria-label="What we do">
                <div className="wrap caps-grid">
                    {capabilities.map(({ Icon, title, text }) => (
                        <div key={title} className="cap">
                            <span className="cap-icon"><Icon /></span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ---------------------------------------------------------- projects */}
            {featuredProjects.length > 0 && (
                <section className="sec sec-alt" aria-labelledby="work-title">
                    <div className="wrap">
                        <div className="sec-head">
                            <div>
                                <p className="kicker">Our projects</p>
                                <h2 id="work-title" className="h2">Buildings we design and build</h2>
                                <p>
                                    Residential and apartment buildings around Yaoundé
                                    {live > 0 && <>, {live} of them under construction now</>}.
                                </p>
                            </div>
                            <Link href="/projects" className="btn btn-line">All projects</Link>
                        </div>
                        <div className="pgrid">
                            {featuredProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
                        </div>
                    </div>
                </section>
            )}

            {/* ---------------------------------------------------------- engineering */}
            <section className="sec" aria-labelledby="eng-title">
                <div className="wrap feature">
                    <figure className="feature-media">
                        <img src="/images/frame-mbalgong.webp" alt="3D structural model of a reinforced-concrete frame, four storeys" loading="lazy" width={1400} height={787} />
                        <figcaption>Structural model of the Mbalgong building, before construction</figcaption>
                    </figure>
                    <div>
                        <p className="kicker">Engineering first</p>
                        <h2 id="eng-title" className="h2 mt-3">Every building starts as a calculated structure</h2>
                        <p className="lede mt-4">
                            Before a block is laid we model the frame, size the columns, beams and slabs, and design foundations for the ground on your plot. Then we build what we calculated.
                        </p>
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
                        <p className="mt-6"><Link href="/services" className="link-more">All services <Arrow size={16} /></Link></p>
                    </div>
                </div>
            </section>

            {/* ---------------------------------------------------------- process */}
            <section className="sec sec-alt" aria-labelledby="steps-title">
                <div className="wrap">
                    <div className="sec-head">
                        <div>
                            <p className="kicker">How we work</p>
                            <h2 id="steps-title" className="h2">From your plot to the finished building</h2>
                            <p>You can bring us in at any step — for the whole project, or just the design or the supervision.</p>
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

            {/* ---------------------------------------------------------- on site */}
            {sitePhotos.length >= 3 && (
                <section className="sec" aria-labelledby="site-title">
                    <div className="wrap">
                        <div className="sec-head">
                            <div>
                                <p className="kicker">On site</p>
                                <h2 id="site-title" className="h2">Recent progress from our sites</h2>
                            </div>
                            <Link href="/projects" className="link-more">All project photos <Arrow size={16} /></Link>
                        </div>
                        <div className="photo-grid">
                            {sitePhotos.map(({ image, project }) => (
                                <Link key={image.id} href={`/projects/${project.slug}`}>
                                    <img src={storageUrl(image.image_path)} alt={image.caption ?? `${cleanTitle(project.title)}, ${project.location}`} loading="lazy" decoding="async" />
                                    <span>{cleanTitle(project.title)}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <ReachUs />
        </Layout>
    );
}
