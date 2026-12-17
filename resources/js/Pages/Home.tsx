import { Link } from '@inertiajs/react';
import ProjectCard from '@/Components/ProjectCard';
import SEOHead from '@/Components/SEOHead';
import { Arrow, PlanIcon, ReachUs, ServiceIcon, formatDate } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, Post, Project, Service } from '@/types';

interface HomeProps {
    meta: Meta;
    featuredServices: Service[];
    featuredProjects: Project[];
    latestPosts?: Pick<Post, 'id' | 'title' | 'slug' | 'excerpt' | 'published_at'>[];
}

const trust = [
    ['Design and build', 'One team from the first visit to the finished structure'],
    ['Structural calculations', 'For every frame and foundation we build'],
    ['Progress photos', 'Taken on site as the building goes up'],
    ['Rond Point Express', 'Our office in Yaoundé'],
];

const steps = [
    ['Site visit', 'We see the plot, the access and the ground, and agree with you what you want to build.'],
    ['Design', 'Plans, 3D renders and the structural calculations for the frame and the foundations.'],
    ['Quote', 'A costed estimate of materials and labour, so you can plan your budget and build in phases.'],
    ['Build', 'We build or supervise the works, and photograph the progress on site as it goes up.'],
];

export default function Home({ meta, featuredServices, featuredProjects, latestPosts = [] }: HomeProps) {
    const projects = featuredProjects.slice(0, 3);
    const mbalgong = featuredProjects.find((p) => p.location?.toLowerCase().includes('mbalgong'));

    // The house-plans card closes the services grid and stretches over the empty columns.
    const n = featuredServices.length;
    const span3 = 3 - (n % 3);
    const span2 = 2 - (n % 2);

    return (
        <Layout>
            <SEOHead meta={meta} />

            {/* ------------------------------------------------ hero */}
            <section className="hero" aria-labelledby="hero-title">
                <picture className="hero-media">
                    <source media="(max-width: 48rem)" srcSet="/images/slide-mbalgong-sm.webp" />
                    <img src="/images/slide-mbalgong.webp" alt="Design render of a four-storey apartment building in Mbalgong, Yaoundé" fetchPriority="high" />
                </picture>
                <div className="wrap hero-inner">
                    <p className="kicker">Engineering &amp; construction · Yaoundé</p>
                    <h1 id="hero-title">Buildings designed <em>with precision,</em> built to last.</h1>
                    <p className="hero-lede">
                        We draw the plans, calculate the structure and build it — one team responsible for your building from the first site visit to the finished structure.
                    </p>
                    <div className="hero-actions">
                        <Link href="/quote-request" className="btn btn-primary">Request a quote <Arrow /></Link>
                        <Link href="/projects" className="btn btn-line-light">See our projects</Link>
                    </div>
                </div>
                <Link href={mbalgong ? `/projects/${mbalgong.slug}` : '/projects'} className="hero-caption">
                    <strong>G+3 apartment building</strong>
                    Mbalgong, Yaoundé · Design render
                </Link>
            </section>

            {/* ------------------------------------------------ what you can count on */}
            <div className="wrap">
                <ul className="trust" aria-label="What you can count on">
                    {trust.map(([t, d]) => (
                        <li key={t}><strong>{t}</strong>{d}</li>
                    ))}
                </ul>
            </div>

            {/* ------------------------------------------------ the firm */}
            <section className="sec" aria-labelledby="firm-title">
                <div className="wrap split">
                    <div className="split-text">
                        <p className="kicker">The firm</p>
                        <h2 id="firm-title" className="h2">Engineers first. <em>Builders</em> by conviction.</h2>
                        <p>
                            Civicon Nexus Engineering is a civil engineering and construction company at Rond Point Express, Yaoundé.
                            Every building we put up starts as a structural model — the columns, beams and slabs calculated before the first block is laid.
                        </p>
                        <p>Then our own team builds it, and photographs the work as it rises.</p>
                        <p className="!mt-8"><Link href="/services" className="btn btn-line">Our services</Link></p>
                    </div>
                    <figure className="photo">
                        <img src="/images/frame-mbalgong.webp" alt="3D structural model of a four-storey reinforced-concrete frame" loading="lazy" width={1400} height={787} />
                        <figcaption>The structural frame behind the Mbalgong render.</figcaption>
                    </figure>
                </div>
            </section>

            {/* ------------------------------------------------ projects */}
            {projects.length > 0 && (
                <section className="sec sec-flush-top" aria-labelledby="work-title">
                    <div className="wrap">
                        <div className="sec-head">
                            <div>
                                <p className="kicker">Selected work</p>
                                <h2 id="work-title" className="h2">Recent projects</h2>
                                <p>From the first render to the concrete on site — each project shows its design and the photos taken as it went up.</p>
                            </div>
                            <Link href="/projects" className="link-more">All projects <Arrow size={16} /></Link>
                        </div>
                        <div className="pfeature" data-count={projects.length}>
                            {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
                        </div>
                    </div>
                </section>
            )}

            {/* ------------------------------------------------ services */}
            <section className="sec bg-tint" aria-labelledby="svc-title">
                <div className="wrap">
                    <div className="sec-head">
                        <div>
                            <p className="kicker">Expertise</p>
                            <h2 id="svc-title" className="h2">What we do</h2>
                            <p>Hire us for the whole project, from the plot to the finished building, or for the part you need.</p>
                        </div>
                        <Link href="/services" className="link-more">All services <Arrow size={16} /></Link>
                    </div>
                    <div className="svc-grid">
                        {featuredServices.map((s) => (
                            <Link key={s.id} href={`/services/${s.slug}`} className="svc-card">
                                <span className="ico"><ServiceIcon title={s.title} /></span>
                                <h3>{s.title}</h3>
                                <p>{s.short_description}</p>
                                <span className="link-more">Learn more <Arrow size={16} /></span>
                            </Link>
                        ))}
                        <Link href="/plans" className="svc-card svc-plans" data-span3={span3} data-span2={span2}>
                            <img src="/images/slide-mbalgong-front-sm.webp" alt="" loading="lazy" />
                            <div>
                                <span className="ico"><PlanIcon /></span>
                                <h3>House plans</h3>
                                <p>Ready-made house plans to download — we can adapt any of them to your plot and budget.</p>
                                <span className="link-more">Browse plans <Arrow size={16} /></span>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ team band */}
            <section className="band" aria-labelledby="team-title">
                <img src="/images/team-site.webp" alt="" loading="lazy" />
                <div className="wrap band-inner">
                    <div>
                        <p className="kicker">On site</p>
                        <h2 id="team-title" className="h2">The people who <em>build</em> what we design.</h2>
                    </div>
                    <div>
                        <p>Our engineers and builders work on the plot, not just on paper — setting out, formwork, reinforcement and concrete, checked as the work goes up.</p>
                        <Link href="/quote-request" className="btn btn-orange">Start your project</Link>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ process */}
            <section className="sec" aria-labelledby="steps-title">
                <div className="wrap process">
                    <div>
                        <p className="kicker">How we work</p>
                        <h2 id="steps-title" className="h2">From your plot to the <em>finished</em> building.</h2>
                        <p>Four steps, with one team responsible from start to finish.</p>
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

            {/* ------------------------------------------------ advice */}
            {latestPosts.length > 0 && (
                <section className="sec bg-tint" aria-labelledby="advice-title">
                    <div className="wrap">
                        <div className="sec-head">
                            <div>
                                <p className="kicker">Advice</p>
                                <h2 id="advice-title" className="h2">Building in Cameroon, explained</h2>
                            </div>
                            <Link href="/blog" className="link-more">All articles <Arrow size={16} /></Link>
                        </div>
                        <div className="acards">
                            {latestPosts.map((post) => (
                                <Link key={post.id} href={`/blog/${post.slug}`} className="acard">
                                    {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>}
                                    <h3>{post.title}</h3>
                                    {post.excerpt && <p>{post.excerpt}</p>}
                                    <span className="link-more">Read the article <Arrow size={16} /></span>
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
