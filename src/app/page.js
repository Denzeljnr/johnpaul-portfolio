import Link from "next/link";
import { getAllProjects, getSiteSettings } from "@/lib/sanity-queries";
import { FEATURED } from "@/lib/featured";
import { CONTACT, NAME, ROLE } from "@/lib/site";
import HashRedirect from "@/components/HashRedirect";
import SortingDesk from "@/components/home/SortingDesk";
import FlipCard from "@/components/home/FlipCard";
import FolderScene from "@/components/home/FolderScene";

export const revalidate = 60;
export const metadata = { alternates: { canonical: "/" } };

// The "Problem Context:" paragraph of a write-up, cut to its first two sentences.
function problemFrom(text = "") {
  const paragraph = text.split(/\n+/).find((p) => /^P?roblem Context:/.test(p)) || "";
  const sentences = paragraph.replace(/^P?roblem Context:\s*/, "").match(/[^.!?]+[.!?]+(\s|$)/g) || [];
  return sentences.slice(0, 2).join("").trim();
}

export default async function Home() {
  const [projects, settings] = await Promise.all([getAllProjects(), getSiteSettings()]);
  const email = settings?.email || CONTACT.email;

  const featured = FEATURED.map(({ slug, evidence }) => {
    const p = projects.find((x) => x.slug === slug);
    return p && { ...p, evidence, problem: problemFrom(p.text), text: undefined };
  }).filter(Boolean);

  return (
    <main>
      <HashRedirect />
      <section className="wrap grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">{NAME}</h1>
          <p className="mt-4 text-xl font-semibold text-teal">{settings?.tagline || ROLE}</p>
          <p className="mt-4 max-w-[34rem] text-lg">
            I build systems that take over repetitive, manual work: agents that read documents, workflows that qualify leads and book appointments, and code when a problem needs it.
          </p>
          <p className="mt-3 text-muted">Based in Abuja, Nigeria. Open to roles and projects.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#work" className="btn-primary">See my best work</a>
            <Link href="/resume" className="btn-quiet">Resume</Link>
            <Link href="/contact" className="btn-quiet">Contact</Link>
          </div>
        </div>
        <SortingDesk />
      </section>

      <FolderScene id="work">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Best work</h2>
        <p className="mt-2 text-muted">Flip a card for the problem, the result and how I know it.</p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <li key={p.slug} className={i === 0 ? "md:col-span-2" : ""}>
              <FlipCard project={p} lead={i === 0} />
            </li>
          ))}
        </ul>
        {featured.length === 0 && <p className="mt-8">Projects could not be loaded. Refresh to try again.</p>}
        <div className="mt-10 flex justify-center">
          <Link href="/projects" className="btn-primary">See all projects</Link>
        </div>
      </FolderScene>

      <section aria-labelledby="hello" className="wrap pb-4 pt-12">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-desk p-7 text-on-desk">
          <h2 id="hello" className="font-display text-2xl font-bold">Hiring, or have a process worth automating?</h2>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${email}`} className="btn bg-lime text-on-tint">Email me</a>
            <Link href="/resume" className="btn border border-on-desk/50">Resume</Link>
            <Link href="/contact" className="btn border border-on-desk/50">Other ways to reach me</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
