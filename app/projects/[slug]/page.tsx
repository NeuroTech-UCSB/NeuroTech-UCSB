import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectsCatalog } from "@/content/get-content";
import {
  PROJECT_DIAGRAM_CAPTIONS,
  ProjectDiagram,
} from "@/app/components/projects/ProjectDiagram";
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
  const catalog = getProjectsCatalog();
  const projectIndex = catalog.projects.findIndex((p) => p.slug === slug);
  const project = catalog.projects[projectIndex];

  if (!project) {
    notFound();
  }

  const prevProject =
    catalog.projects[
      (projectIndex - 1 + catalog.projects.length) % catalog.projects.length
    ];
  const nextProject =
    catalog.projects[(projectIndex + 1) % catalog.projects.length];

  return (
    <div className={`projects-page project-tone-${project.accentTone}`}>
      <div className="film-grain" aria-hidden="true" />

      <div className="projects-container">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="project-breadcrumb">
          <Link href="/projects" className="project-breadcrumb-link">
            Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span>{project.title}</span>
        </nav>

        {/* Open Editorial Header */}
        <header className="project-detail-hero">
          <div className="project-detail-hero-inner">
            <p className="project-detail-kicker">{project.shortTag}</p>
            <h1 className="project-detail-title">{project.title}</h1>
            <p className="project-detail-lede">{project.shortSummary}</p>
          </div>
        </header>

        {/* Editorial Body + Context Sidebar */}
        <div className="project-detail-grid">
          <article className="project-editorial-column">
            <figure className="project-diagram-frame">
              <div className="project-diagram-canvas">
                <ProjectDiagram
                  waveStyle={project.waveStyle}
                  label={project.title}
                />
              </div>
              <figcaption className="project-diagram-meta">
                <span>{PROJECT_DIAGRAM_CAPTIONS[project.waveStyle]}</span>
                <span className="project-diagram-tag">{project.shortTag}</span>
              </figcaption>
            </figure>

            <section>
              <h2 className="project-section-heading">
                What the team is exploring
              </h2>
              {project.overviewParagraphs.map((paragraph, index) => (
                <p key={index} className="project-prose-p">
                  {paragraph}
                </p>
              ))}
            </section>

            {project.scopeNote && (
              <aside className="project-scope-callout" aria-label="Project scope note">
                <p className="project-scope-label">Note on scope</p>
                <p className="project-scope-text">{project.scopeNote}</p>
              </aside>
            )}

            {project.imageSrc && (
              <figure className="project-photo-figure">
                <div className="project-photo-wrap">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt ?? project.title}
                    fill
                    sizes="(min-width: 960px) 60vw, 100vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </figure>
            )}

            <section>
              <h2 className="project-section-heading">
                {project.howItWorksHeading}
              </h2>
              {project.howItWorksBody.map((paragraph, index) => (
                <p key={index} className="project-prose-p">
                  {paragraph}
                </p>
              ))}
            </section>
          </article>

          <aside className="project-sidebar" aria-label="Project context">
            <dl className="project-context-list">
              {project.contextItems.map((item) => (
                <div key={item.label} className="project-context-row">
                  <dt className="project-context-label">{item.label}</dt>
                  <dd className="project-context-value">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="project-sidebar-block">
              <p className="project-sidebar-heading">Skills practiced</p>
              <ul className="project-skills-tags">
                {project.skills.map((skill) => (
                  <li key={skill} className="project-skill-chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-sidebar-block">
              <p className="project-sidebar-heading">
                Support or collaborate
              </p>
              <p className="project-sponsor-note">
                Interested in advising this team, sponsoring components, or
                learning more about the work?
              </p>
              <Link href="/#contact" className="project-sponsor-link">
                <span>Contact NeuroTech@UCSB</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </div>

        {/* Previous / Next Project Links */}
        <nav
          aria-label="Browse other projects"
          className="project-pagination"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="project-pager-link"
          >
            <span className="project-pager-dir">← Previous project</span>
            <span className="project-pager-title">{prevProject.title}</span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="project-pager-link is-next"
          >
            <span className="project-pager-dir">Next project →</span>
            <span className="project-pager-title">{nextProject.title}</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
