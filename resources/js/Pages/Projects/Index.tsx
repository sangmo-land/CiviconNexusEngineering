import ProjectCard from '@/Components/ProjectCard';
import SEOHead from '@/Components/SEOHead';
import { PageHeader, Pagination, ReachUs } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta, PaginatedData, Project } from '@/types';

interface ProjectsIndexProps {
    meta: Meta;
    projects: PaginatedData<Project>;
}

export default function ProjectsIndex({ meta, projects }: ProjectsIndexProps) {
    return (
        <Layout>
            <SEOHead meta={meta} />
            <PageHeader
                title="Our projects"
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
                description="Buildings we have designed, built or supervised in and around Yaoundé — each with its design and the photos taken on site."
            />

            <section className="sec sec-alt">
                <div className="wrap">
                    {projects.data.length ? (
                        <div className="pgrid">
                            {projects.data.map((p) => <ProjectCard key={p.id} project={p} headingLevel="h2" />)}
                        </div>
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
