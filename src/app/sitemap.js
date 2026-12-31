import { getAllProjects } from "@/lib/sanity-queries";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap() {
  const projects = await getAllProjects();
  return [
    { url: SITE_URL },
    ...["/projects", "/about", "/resume", "/contact"].map((path) => ({ url: `${SITE_URL}${path}` })),
    ...projects.map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, lastModified: p._updatedAt })),
  ];
}
