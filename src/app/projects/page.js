import { Suspense } from "react";
import { getAllProjects } from "@/lib/sanity-queries";
import { urlFor } from "@/sanity/image";
import { FEATURED, isEmployerWork, isFeatured } from "@/lib/featured";
import ProjectBrowser, { ProjectList } from "@/components/projects/ProjectBrowser";

export const revalidate = 60;
export const metadata = {
  title: "Projects",
  description: "Every project: AI automations built with n8n and Gemini, and coded and infrastructure work.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const all = await getAllProjects();
  const rank = (slug) => (isFeatured(slug) ? FEATURED.findIndex((f) => f.slug === slug) : FEATURED.length);
  // Only what a card needs is sent to the browser. Featured projects come first.
  const projects = all
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      oneLiner: p.oneLiner,
      tag: p.tags?.[0] || "Project",
      image: p.coverImage?.asset ? urlFor(p.coverImage).width(480).height(270).url() : null,
      featured: isFeatured(p.slug),
      other: isEmployerWork(p),
    }))
    .sort((a, b) => rank(a.slug) - rank(b.slug));

  return (
    <main className="wrap py-10">
      <h1 className="font-display text-4xl font-bold sm:text-5xl">Projects</h1>
      {projects.length === 0 ? (
        <p className="mt-6">Projects could not be loaded. Refresh to try again.</p>
      ) : (
        // The fallback is the full list, so every link is in the first HTML.
        <Suspense fallback={<ProjectList projects={projects} />}>
          <ProjectBrowser projects={projects} />
        </Suspense>
      )}
    </main>
  );
}
