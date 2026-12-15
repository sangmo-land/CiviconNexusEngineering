import { Link } from '@inertiajs/react';
import { Arrow, SiteBoard, cleanTitle, photosInOrder, storageUrl } from '@/Components/ui';
import type { Project } from '@/types';

/** Five tiles fill a row on desktop: up to five photos, or four and a "more" tile. */
const TILES = 5;

/** One project: title, its site signboard, and a strip of its site photos. */
export default function ProjectRow({ project, headingLevel = 'h3' }: { project: Project; headingLevel?: 'h2' | 'h3' }) {
    const Heading = headingLevel;
    const href = `/projects/${project.slug}`;
    const photos = photosInOrder(project);
    const shown = photos.length <= TILES ? photos : photos.slice(0, TILES - 1);
    const more = photos.length - shown.length;
    const title = cleanTitle(project.title);

    return (
        <article className="prow" aria-labelledby={`p-${project.id}`}>
            <div className="prow-text">
                <p className="kicker">{project.project_type}</p>
                <Heading id={`p-${project.id}`} className="prow-title mt-1">
                    <Link href={href}>{title}</Link>
                </Heading>
                <p className="prow-sub">{project.location}</p>
                <Link href={href} className="link-more">
                    {photos.length ? `See the project and all ${photos.length} photos` : 'See the project'} <Arrow size={16} />
                </Link>
            </div>

            {shown.length > 0 && (
                <div className="strip" role="list" aria-label={`Site photos, ${title}`}>
                    {shown.map((img, i) => (
                        <Link key={img.id} href={`${href}#photo-${i + 1}`} className="strip-item" role="listitem">
                            <img
                                src={storageUrl(img.image_path)}
                                alt={img.caption ?? `${title}, photo ${i + 1} of ${photos.length}`}
                                loading="lazy"
                                decoding="async"
                            />
                        </Link>
                    ))}
                    {more > 0 && (
                        <Link href={href} className="strip-more" role="listitem">
                            <span>+{more} more</span>
                            <span className="small muted">photos</span>
                        </Link>
                    )}
                </div>
            )}

            <div className="prow-board">
                <SiteBoard project={project} heading={false} compact />
            </div>
        </article>
    );
}
