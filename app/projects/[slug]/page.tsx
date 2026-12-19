import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectsCatalog } from "@/content/get-content";
import { ProjectDetailTracker } from "@/app/components/shared/ProjectDetailTracker";
import "../projects.css";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  const { projects } = getProjectsCatalog();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found — NeuroTech@UCSB" };
  }

  return {
    title: `${project.title} — NeuroTech@UCSB`,
    description: project.shortSummary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { projects } = getProjectsCatalog();
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="project-detail-page">
      {/* Top Hero Header */}
      <header className="page-head project-detail-head">
        <div className="wrap">
          <Link href="/projects" className="project-back-link">
            <span aria-hidden="true">←</span>
            <span>All Projects</span>
          </Link>

          <p className="eyebrow">{project.shortTag}</p>
          <h1>{project.title}</h1>
          <p className="page-lead">{project.shortSummary}</p>
        </div>
      </header>

      {/* Main 2-column feature layout with sticky stage-accented diagram */}
      <section className="block project-detail-body">
        <div className="wrap">
          <ProjectDetailTracker project={project} />

          {/* Prev / Next project navigation */}
          <nav
            aria-label="Browse adjacent projects"
            className="project-pager"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="project-pager-link"
            >
              <span aria-hidden="true">←</span>
              <span>{prevProject.title}</span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="project-pager-link is-next"
            >
              <span>{nextProject.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      </section>
    </article>
  );
}
