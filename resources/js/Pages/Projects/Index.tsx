import ProjectRow from '@/Components/ProjectRow';
import SEOHead from '@/Components/SEOHead';
import { PageHeader, Pagination, ReachUs } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, PaginatedData, Project } from '@/types';

interface ProjectsIndexProps {
    meta: Meta;
    projects: PaginatedData<Project>;
}

export default function ProjectsIndex({ meta, projects }: ProjectsIndexProps) {
    const live = projects.data.filter((p) => p.is_ongoing).length;

    return (
        <Layout>
            <SEOHead meta={meta} />
            <PageHeader
                title="Projects"
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
                description={
                    <>
                        Buildings we have designed, built or supervised, with the photos taken on site.
                        {live > 0 && <> {live} {live === 1 ? 'is' : 'are'} under construction now.</>}
                    </>
                }
            />

            <section className="sec sec-white">
                <div className="wrap">
                    {projects.data.length ? (
                        projects.data.map((p) => <ProjectRow key={p.id} project={p} headingLevel="h2" />)
                    ) : (
                        <p className="lede">Projects will be published here soon.</p>
                    )}
                    <Pagination data={projects} label="Projects" />
                </div>
            </section>

            <ReachUs title="Planning a building like these?" />
        </Layout>
    );
}
