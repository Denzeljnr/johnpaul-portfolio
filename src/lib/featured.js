// Which projects lead the home page, strongest first. Card text comes from Sanity.
// `evidence` says how each result is known; change it only if the facts change.
export const FEATURED = [
  { slug: "ai-medical-document-processing-system", evidence: "Personal build, tested with sample documents. Not a client deployment." },
  { slug: "ai-incident-response-agent", evidence: "Personal build, tested against a demo API made to break on purpose. No time saving measured." },
  { slug: "multi-agent-ai-cv-optimizer", evidence: "Personal build. A working prototype." },
  { slug: "ai-real-estate-document-processing-system", evidence: "Personal build, tested with sample offers and applications." },
  { slug: "multi-agent-research-system", evidence: "Personal build. No time saving measured." },
];

export const evidenceFor = (slug) => FEATURED.find((f) => f.slug === slug)?.evidence;

export const isFeatured = (slug) => FEATURED.some((f) => f.slug === slug);
export const isEmployerWork = (project) => Boolean(project.clientScope?.includes("Logibells"));
