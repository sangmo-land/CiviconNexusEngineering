import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { Arrow, cleanTitle, projectStatus, storageUrl } from '@/Components/ui';
import type { Project } from '@/types';

/** A project as a card: its cover image (usually the design render), status, location and our role. */
export default function ProjectCard({ project, headingLevel = 'h3' }: { project: Project; headingLevel?: 'h2' | 'h3' }) {
    const Heading = headingLevel;
    const cover = project.images?.[0];
    const status = projectStatus(project);
    const title = cleanTitle(project.title);
    const [failed, setFailed] = useState(false);
    const count = project.images?.length ?? 0;

    return (
        <Link href={`/projects/${project.slug}`} className="pcard">
            <div className="pcard-media">
                {cover && !failed ? (
                    <img src={storageUrl(cover.image_path)} alt={cover.caption ?? title} loading="lazy" decoding="async" onError={() => setFailed(true)} />
                ) : (
                    <div className="media-empty" aria-hidden="true"><img src="/images/logo.png" alt="" width={52} height={56} /></div>
                )}
                <span className={`pill ${status.live ? 'pill-live' : ''}`}>{status.text}</span>
            </div>
            <div className="pcard-body">
                <p className="pcard-meta">{project.project_type} · {project.location}</p>
                <Heading>{title}</Heading>
                {project.role && <p className="pcard-role">{project.role}</p>}
                <span className="pcard-foot">
                    View project <span className="inline-flex items-center gap-2 font-medium text-muted">{count > 0 && `${count} photos`} <Arrow size={16} /></span>
                </span>
            </div>
        </Link>
    );
}
