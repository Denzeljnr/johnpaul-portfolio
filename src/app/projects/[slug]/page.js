import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { getProjectBySlug, getAllProjects } from "@/lib/sanity-queries";
import { urlFor } from "@/sanity/image";
import { evidenceFor } from "@/lib/featured";
import MetricsRow from "@/components/MetricsRow";
import Gallery from "@/components/Gallery";
import LoomEmbed from "@/components/LoomEmbed";

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  const description = project.oneLiner;
  return {
    title: project.title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.title,
      description,
      images: project.coverImage?.asset ? [urlFor(project.coverImage).width(1200).height(630).url()] : ["/opengraph-image"],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const facts = [
    ["Role", project.role],
    ["Client or scope", project.clientScope],
    ["Outcome", project.primaryOutcome],
    ["Tools", project.tags?.join(", ")],
  ].filter(([, value]) => value);
  const links = [
    [project.links?.repo, "View the code"],
    [project.links?.workflowJson, "View the n8n workflow"],
  ].filter(([href]) => href);
  const evidence = evidenceFor(slug);

  return (
    <main className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
      <Link href="/projects" className="link inline-block py-2">Back to all projects</Link>

      <ViewTransition name={`project-${slug}`} share="morph" default="none">
        <header className="mt-4">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">{project.title}</h1>
          <p className="mt-3 text-lg">{project.oneLiner}</p>
          {project.coverImage?.asset && (
            <Image
              src={urlFor(project.coverImage).width(1200).height(675).url()}
              alt=""
              width={1200}
              height={675}
              preload
              sizes="(min-width: 768px) 704px, 100vw"
              className="mt-6 w-full rounded-xl"
            />
          )}
        </header>
      </ViewTransition>

      <dl className="mt-8 grid gap-5 rounded-xl border border-line bg-surface p-5 sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      {evidence && <p className="mt-3 italic text-muted">{evidence}</p>}

      {links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map(([href, label], i) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={i === 0 ? "btn-primary" : "btn-quiet"}>{label}</a>
          ))}
        </div>
      )}

      <div className="mt-8 space-y-8">
        {project.loomVideo && <LoomEmbed url={project.loomVideo} title={project.title} />}
        {project.videoFileUrl && (
          <video controls playsInline preload="metadata" className="w-full rounded-xl" src={project.videoFileUrl} aria-label={`Demo of ${project.title}`} />
        )}
        {project.metrics?.length > 0 && <MetricsRow metrics={project.metrics} />}
        <article className="prose max-w-[68ch]">{project.body && <PortableText value={project.body} />}</article>
        {project.gallery?.some((g) => g?.asset) && (
          <section>
            <h2 className="mb-4 font-display text-2xl font-bold">Workflow and screenshots</h2>
            <Gallery images={project.gallery} />
          </section>
        )}
      </div>
    </main>
  );
}
