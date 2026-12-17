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
                                <p>{photos.length} {photos.length === 1 ? 'image' : 'images'}, in the order they were added. Select one to enlarge it.</p>
                            </div>
                            <Link href="/projects" className="link-more"><Arrow className="rotate-180" size={16} /> All projects</Link>
                        </div>
                        <div className="gallery">
                            {photos.map((img, i) => (
                                <button key={img.id} id={`photo-${i + 1}`} type="button" onClick={() => setSelected(i)} aria-label={`Enlarge image ${i + 1}`}>
                                    <img src={images[i].src} alt={images[i].alt} loading="lazy" decoding="async" />
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <ReachUs title="Planning a building like this one?" />

            <Lightbox images={images} index={selected} onChange={setSelected} onClose={close} title={title} />
        </Layout>
    );
}
