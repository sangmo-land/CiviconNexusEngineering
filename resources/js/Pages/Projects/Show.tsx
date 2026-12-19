import { Link } from '@inertiajs/react';
import { useCallback, useEffect, useState } from 'react';
import Lightbox from '@/Components/Lightbox';
import SEOHead from '@/Components/SEOHead';
import {
    Arrow,
    Crumbs,
    PHONE,
    PHONE_HREF,
    ProjectFacts,
    ReachUs,
    WHATSAPP_URL,
    cleanTitle,
    photosInOrder,
    storageUrl,
} from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, Project } from '@/types';

interface ProjectShowProps {
    meta: Meta;
    project: Project;
}

export default function ProjectShow({ meta, project }: ProjectShowProps) {
    const title = cleanTitle(project.title);
    const cover = project.images?.[0];
    const photos = photosInOrder(project);
    const images = photos.map((img, i) => ({
        src: storageUrl(img.image_path),
        alt: img.caption ?? `${title}, photo ${i + 1} of ${photos.length}`,
    }));
    const [selected, setSelected] = useState<number | null>(null);
    const close = useCallback(() => setSelected(null), []);

    // Links of the form #photo-N open that photo.
    useEffect(() => {
        const m = window.location.hash.match(/^#photo-(\d+)$/);
        if (m) {
            const i = Number(m[1]) - 1;
            if (i >= 0 && i < photos.length) setSelected(i);
        }
    }, [photos.length]);

    return (
        <Layout>
            <SEOHead meta={meta} />

            <section className="phero" aria-labelledby="project-title">
                {cover && (
                    <div className="phero-media">
                        <img src={storageUrl(cover.image_path)} alt="" fetchPriority="high" />
                    </div>
                )}
                <div className="wrap phero-inner">
                    <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }, { label: title }]} />
                    {project.project_type && <p className="kicker">{project.project_type}</p>}
                    <h1 id="project-title" className="h1">{title}</h1>
                    {project.location && <p className="lede">{project.location}</p>}
                </div>
            </section>

            <section aria-label="Project details">
                <div className="wrap"><ProjectFacts project={project} /></div>
            </section>

            {project.description && (
                <section className="sec" aria-labelledby="about-title">
                    <div className="wrap detail-grid">
                        <div>
                            <p className="kicker">The project</p>
                            <h2 id="about-title" className="h2 mt-4">About this <em>building</em></h2>
                            <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: project.description }} />
                        </div>
                        <aside className="detail-aside">
                            <div className="aside-box aside-dark">
                                <h2>Building something similar?</h2>
                                <p className="mt-2 muted">The same engineers can look at your plot and your plans.</p>
                                <div className="mt-6 grid gap-2">
                                    <Link href="/quote-request" className="btn btn-orange btn-block">Request a quote</Link>
                                    <a href={PHONE_HREF} className="btn btn-line-light btn-block">{PHONE}</a>
                                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-2 text-center text-sm font-semibold underline underline-offset-4">or message us on WhatsApp</a>
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>
            )}

            {photos.length > 0 && (
                <section className="sec bg-tint" aria-labelledby="photos-title">
                    <div className="wrap">
                        <div className="sec-head">
                            <div>
                                <p className="kicker">Gallery</p>
                                <h2 id="photos-title" className="h2">Design and site photos</h2>
                                <p>{photos.length} {photos.length === 1 ? 'image' : 'images'} from design to site.</p>
                            </div>
                            {photos.length > 1 && (
                                <button type="button" className="link-more" onClick={() => setSelected(0)}>
                                    View all {photos.length} photos <Arrow size={16} />
                                </button>
                            )}
                        </div>
                        <div className="gallery" data-count={Math.min(photos.length, 5)}>
                            {photos.slice(0, 5).map((img, i) => {
                                const more = i === 4 && photos.length > 5 ? photos.length - 4 : 0;
                                return (
                                    <button
                                        key={img.id}
                                        type="button"
                                        onClick={() => setSelected(i)}
                                        aria-label={more ? `View all ${photos.length} photos` : `Enlarge photo ${i + 1} of ${photos.length}`}
                                    >
                                        <img src={images[i].src} alt={more ? '' : images[i].alt} loading="lazy" decoding="async" />
                                        {more > 0 && (
                                            <span className="gallery-more" aria-hidden="true">
                                                <strong>+{more}</strong>
                                                <span>View all photos</span>
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            <ReachUs title="Planning a building like this one?" />

            <Lightbox images={images} index={selected} onChange={setSelected} onClose={close} title={title} />
        </Layout>
    );
}
