import { Link } from '@inertiajs/react';
import { useCallback, useEffect, useState } from 'react';
import Lightbox from '@/Components/Lightbox';
import SEOHead from '@/Components/SEOHead';
import {
    Arrow,
    Crumbs,
    PHONE,
    PHONE_HREF,
    ReachUs,
    SiteBoard,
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

    // Links from the home page strip point at #photo-N: open that photo.
    useEffect(() => {
        const m = window.location.hash.match(/^#photo-(\d+)$/);
        if (m) {
            const i = Number(m[1]) - 1;
            if (i >= 0 && i < photos.length) {
                document.getElementById(`photo-${i + 1}`)?.scrollIntoView({ block: 'center' });
                setSelected(i);
            }
        }
    }, [photos.length]);

    return (
        <Layout>
            <SEOHead meta={meta} />

            <header className="phead">
                <div className="wrap">
                    <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }, { label: title }]} />
                    <div className="proj-head">
                        <div>
                            <p className="kicker">{project.project_type}</p>
                            <h1 className="h1 mt-2">{title}</h1>
                            <p className="lede">{project.location}</p>
                        </div>
                        <SiteBoard project={project} />
                    </div>
                    {cover && (
                        <div className="proj-cover">
                            <img src={storageUrl(cover.image_path)} alt={cover.caption ?? title} fetchPriority="high" />
                        </div>
                    )}
                </div>
            </header>

            {project.description && (
                <section className="sec" aria-labelledby="about-title">
                    <div className="wrap detail-grid">
                        <div>
                            <h2 id="about-title" className="h2">About the project</h2>
                            <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: project.description }} />
                        </div>
                        <aside className="detail-aside">
                            <div className="aside-box">
                                <h2>Building something similar?</h2>
                                <p className="mt-2 muted">The same engineers can look at your plot and your plans.</p>
                                <div className="mt-4 grid gap-2">
                                    <Link href="/quote-request" className="btn btn-primary btn-block">Request a quote</Link>
                                    <a href={PHONE_HREF} className="btn btn-line btn-block">{PHONE}</a>
                                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link mt-1 text-center">or message us on WhatsApp</a>
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>
            )}

            {photos.length > 0 && (
                <section className="sec sec-white rule" aria-labelledby="photos-title">
                    <div className="wrap">
                        <div className="sec-head">
                            <div>
                                <h2 id="photos-title" className="h2">Photos from site</h2>
                                <p>{photos.length} photos, in the order they were taken. Select one to enlarge it.</p>
                            </div>
                        </div>
                        <div className="gallery">
                            {photos.map((img, i) => (
                                <button key={img.id} id={`photo-${i + 1}`} type="button" onClick={() => setSelected(i)} aria-label={`Enlarge photo ${i + 1}`}>
                                    <img src={images[i].src} alt={images[i].alt} loading="lazy" decoding="async" />
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <div className="wrap sec-tight">
                <Link href="/projects" className="link-more"><Arrow className="rotate-180" size={16} /> All projects</Link>
            </div>

            <ReachUs title="Planning a building like this one?" />

            <Lightbox images={images} index={selected} onChange={setSelected} onClose={close} title={title} />
        </Layout>
    );
}
