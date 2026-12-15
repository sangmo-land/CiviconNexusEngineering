import { Link } from '@inertiajs/react';
import { useRef } from 'react';
import HeroSlides, { type Slide } from '@/Components/HeroSlides';
import ProjectCard from '@/Components/ProjectCard';
import SEOHead from '@/Components/SEOHead';
import { Arrow, ReachUs, formatDate } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, Post, Project, Service } from '@/types';

interface HomeProps {
    meta: Meta;
    featuredServices: Service[];
    featuredProjects: Project[];
    latestPosts?: Pick<Post, 'id' | 'title' | 'slug' | 'excerpt' | 'published_at'>[];
}

const steps = [
    ['Site visit', 'We see the plot, the access and the ground, and agree with you what you want to build.'],
    ['Design', 'Plans, 3D renders and the structural calculations for the frame and the foundations.'],
    ['Quote', 'A costed estimate of materials and labour, so you can plan your budget and build in phases.'],
    ['Build', 'We build or supervise the works, and photograph the progress on site as it goes up.'],
];

/** Link a slide to the project at that location, if it is published. */
function projectAt(projects: Project[], place: string) {
    const p = projects.find((x) => x.location?.toLowerCase().includes(place.toLowerCase()));
    return p ? `/projects/${p.slug}` : '/projects';
}

export default function Home({ meta, featuredServices, featuredProjects, latestPosts = [] }: HomeProps) {
    const scroller = useRef<HTMLDivElement>(null);
    const scroll = (dir: number) => scroller.current?.scrollBy({ left: dir * scroller.current.clientWidth * 0.9, behavior: 'smooth' });

    const slides: Slide[] = [
        {
            src: '/images/slide-mbalgong.webp',
            srcSmall: '/images/slide-mbalgong-sm.webp',
            alt: 'Design render of a four-storey apartment building in Mbalgong, Yaoundé',
            place: 'Mbalgong, Yaoundé',
            label: 'G+3 apartment building',
            href: projectAt(featuredProjects, 'Mbalgong'),
        },
        {
            src: '/images/slide-essazock.webp',
            srcSmall: '/images/slide-essazock-sm.webp',
            alt: 'Block walls of a duplex rising on site in Essazock, Yaoundé',
            place: 'Essazock, Yaoundé',
            label: 'Duplex, on site',
            href: projectAt(featuredProjects, 'Essazock'),
        },
        {
            src: '/images/slide-mbalgong-front.webp',
            srcSmall: '/images/slide-mbalgong-front-sm.webp',
            alt: 'Front elevation render of the Mbalgong apartment building',
            place: 'Mbalgong, Yaoundé',
            label: 'G+3 apartment building, front elevation',
            href: projectAt(featuredProjects, 'Mbalgong'),
        },
    ];

    return (
        <Layout>
            <SEOHead meta={meta} />

            {/* ------------------------------------------------ hero (Mortenson) */}
            <HeroSlides slides={slides}>
                <p className="caps">Design · Engineering · Construction</p>
                <h1>Designed by engineers. Built to last.</h1>
                <div className="hero-actions">
                    <Link href="/quote-request" className="btn btn-primary">Request a quote</Link>
                    <Link href="/projects" className="btn btn-line-light">Our projects</Link>
                </div>
            </HeroSlides>

            {/* ------------------------------------------------ dark collage (Mortenson) */}
            <section className="sec bg-char" aria-labelledby="intro-title">
                <div className="wrap collage">
                    <h2 id="intro-title" className="collage-head">
                        Together with our clients, we design and build <span className="accent-blue">homes and apartment buildings across Yaoundé</span>
                    </h2>
                    <figure className="collage-small">
                        <img src="/images/worker-wall.webp" alt="A member of our site team laying block walls" loading="lazy" width={900} height={675} />
                    </figure>
                    <figure className="collage-big">
                        <img src="/images/frame-mbalgong.webp" alt="3D structural model of a four-storey reinforced-concrete frame" loading="lazy" width={1400} height={787} />
                    </figure>
                    <div className="collage-text">
                        <p>
                            Civicon Nexus Engineering is a civil engineering and construction company at Rond Point Express, Yaoundé.
                            We draw the plans, calculate the structure and build it — so one team is responsible for your building from the first site visit to the finished structure.
                        </p>
                        <Link href="/services" className="btn btn-line-light">Our services ↗</Link>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ projects (Mortenson) */}
            {featuredProjects.length > 0 && (
                <section className="sec bg-grey" aria-labelledby="work-title">
                    <div className="wrap">
                        <div className="sec-head">
                            <div>
                                <h2 id="work-title" className="h2">Seeing is believing</h2>
                                <p>Every project shows its design and the photos taken on site as the building goes up — so you can judge our work for yourself.</p>
                            </div>
                            <div className="flex items-center gap-4">
                                {featuredProjects.length > 3 && (
                                    <div className="scroll-btns">
                                        <button type="button" onClick={() => scroll(-1)} aria-label="Previous projects"><Arrow className="rotate-180" /></button>
                                        <button type="button" onClick={() => scroll(1)} aria-label="Next projects"><Arrow /></button>
                                    </div>
                                )}
                                <Link href="/projects" className="btn btn-dark">View our projects</Link>
                            </div>
                        </div>
                        <div className="pscroll" ref={scroller}>
                            {featuredProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
                        </div>
                    </div>
                </section>
            )}

            {/* ------------------------------------------------ services (Brightstone) */}
            <section className="sec bg-paper" aria-labelledby="svc-title">
                <div className="wrap feature">
                    <figure className="framed">
                        <img src="/images/slide-mbalgong-front-sm.webp" alt="Front elevation render of the Mbalgong apartment building" loading="lazy" width={1100} height={619} />
                    </figure>
                    <div>
                        <p className="caps" style={{ color: 'var(--blue-ink)' }}>Our services</p>
                        <h2 id="svc-title" className="h2 mt-4" style={{ fontWeight: 500 }}>
                            Engineering you can <span className="accent">build on.</span>
                        </h2>
                        <div className="ornament" aria-hidden="true" />
                        <p className="lede">From the structural design to the last concrete pour, we can take on the whole project or the part you need.</p>
                        {featuredServices.length > 0 && (
                            <ul className="svc-list mt-8">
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

            {/* ------------------------------------------------ photo band (McCarthy) */}
            <section className="band" aria-labelledby="team-title">
                <img src="/images/team-site.webp" alt="" loading="lazy" />
                <div className="wrap">
                    <div className="band-inner">
                        <p className="caps">On site</p>
                        <h2 id="team-title" className="h2 h-light">A site team <strong>focused on your building</strong></h2>
                        <p>Our engineers and builders work on the plot, not just on paper — setting out, formwork, reinforcement and concrete, checked as the work goes up.</p>
                        <Link href="/quote-request" className="btn btn-primary">Start your project</Link>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ process */}
            <section className="sec" aria-labelledby="steps-title">
                <div className="wrap">
                    <div className="sec-head">
                        <div>
                            <p className="caps">How we work</p>
                            <h2 id="steps-title" className="h2 h-light">From your plot <strong>to the finished building</strong></h2>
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

            {/* ------------------------------------------------ advice (Arup) */}
            {latestPosts.length > 0 && (
                <section className="sec bg-paper" aria-labelledby="advice-title">
                    <div className="wrap">
                        <div className="sec-head">
                            <div>
                                <p className="caps">Advice</p>
                                <h2 id="advice-title" className="h2">Building in Cameroon, explained</h2>
                            </div>
                            <Link href="/blog" className="link-more">All articles <Arrow size={16} /></Link>
                        </div>
                        <div className="acards">
                            {latestPosts.map((post) => (
                                <Link key={post.id} href={`/blog/${post.slug}`} className="acard">
                                    <span className="caps">Article</span>
                                    <h3>{post.title}</h3>
                                    {post.excerpt && <p>{post.excerpt}</p>}
                                    {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>}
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
