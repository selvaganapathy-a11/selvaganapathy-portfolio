import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { profile, projects } from "@/lib/data";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} — Case Study`,
    description: project.pitch,
    openGraph: { title: `${project.name} | ${profile.name}`, description: project.pitch, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="case-page">
      <div className="case-top">
        <Link href="/#work"><ArrowLeft size={16} /> BACK TO SELECTED WORK</Link>
        <span>CASE STUDY / {project.number}</span>
      </div>
      <div className="case-hero" style={{ background: project.visual }}>
        <span>{project.category}</span>
        <h1>{project.name}</h1>
        <p>{project.pitch}</p>
        <div className="case-mock" aria-hidden="true">
          <div className="mock-top"><i /><i /><i /><span>{project.name.toUpperCase()}</span></div>
          <div className="mock-content"><b>{project.name}<br /><em>Built for discovery.</em></b></div>
        </div>
      </div>
      <section className="case-details">
        <div><p className="eyebrow">OVERVIEW</p><h2>Digital experience,<br /><em>thoughtfully built.</em></h2></div>
        <div>
          <p>{project.description}</p>
          <p>{project.outcome}</p>
          <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          {project.url ? (
            <a className="button button-primary" href={project.url} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight size={16} /></a>
          ) : (
            <p className="case-note">A public live link is not listed for this project. Contact me for further details.</p>
          )}
        </div>
      </section>
      <div className="case-bottom"><Link href="/#work">← Explore more work</Link><Link href="/#contact">Start a conversation ↗</Link></div>
    </main>
  );
}
