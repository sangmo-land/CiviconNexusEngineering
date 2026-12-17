import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { cleanTitle, projectStatus, storageUrl } from '@/Components/ui';
import type { Project } from '@/types';

/** A project card: rounded cover image, then status tag, title, location and our role. */
export default function ProjectCard({ project, headingLevel = 'h3' }: { project: Project; headingLevel?: 'h2' | 'h3' }) {
    const Heading = headingLevel;
    const cover = project.images?.[0];
    const status = projectStatus(project);
    const title = cleanTitle(project.title);
    const [failed, setFailed] = useState(false);
    const meta = [project.location, project.role].filter(Boolean).join(' · ');

    return (
        <Link href={`/projects/${project.slug}`} className="pcard">
            <div className="pcard-media">
                {cover && !failed ? (
                    <img src={storageUrl(cover.image_path)} alt={cover.caption ?? title} loading="lazy" decoding="async" onError={() => setFailed(true)} />
                ) : (
                    <div className="media-empty" aria-hidden="true"><img src="/images/logo.png" alt="" width={52} height={56} /></div>
                )}
            </div>
            <div className="pcard-body">
                <span className={`tag ${status.live ? 'tag-live' : 'tag-done'}`}>{status.text}</span>
                <Heading>{title}</Heading>
                {meta && <p className="pcard-meta">{meta}</p>}
            </div>
        </Link>
    );
}
