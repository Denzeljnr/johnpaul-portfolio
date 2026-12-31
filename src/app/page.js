import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { getAllProjects, getSiteSettings } from "@/lib/sanity-queries";
import { urlFor } from "@/sanity/image";
import { FEATURED } from "@/lib/featured";
import { SKILLS } from "@/lib/profile";
import { CONTACT, NAME, ROLE } from "@/lib/site";
import CopyEmailButton from "@/components/CopyEmailButton";
import SortingDesk from "@/components/home/SortingDesk";
import FlipCard from "@/components/home/FlipCard";
import FolderScene from "@/components/home/FolderScene";
import SortingSteps from "@/components/home/SortingSteps";
import Timeline from "@/components/home/Timeline";

export const revalidate = 60;

// The "Problem Context:" paragraph of a write-up, cut to its first two sentences.
function problemFrom(text = "") {
  const paragraph = text.split(/\n+/).find((p) => /^P?roblem Context:/.test(p)) || "";
  const sentences = paragraph.replace(/^P?roblem Context:\s*/, "").match(/[^.!?]+[.!?]+(\s|$)/g) || [];
  return sentences.slice(0, 2).join("").trim();
}

const isEmployerWork = (p) => p.clientScope?.includes("Logibells");

export default async function Home() {
  const [projects, settings] = await Promise.all([getAllProjects(), getSiteSettings()]);
  const email = settings?.email || CONTACT.email;
  const linkedin = settings?.linkedin || CONTACT.linkedin;

  const featured = FEATURED.map(({ slug, evidence }) => {
    const p = projects.find((x) => x.slug === slug);
    return p && { ...p, evidence, problem: problemFrom(p.text), text: undefined };
  }).filter(Boolean);
  const rest = projects.filter((p) => !FEATURED.some((f) => f.slug === p.slug));
  const more = rest.filter((p) => !isEmployerWork(p));
  const other = rest.filter(isEmployerWork);

  return (
    <main>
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
            <a href="#contact" className="btn-quiet">Contact</a>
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
      </FolderScene>

      {more.length > 0 && (
        <section id="more" className="wrap py-16">
          <h2 className="font-display text-3xl font-bold">More automations</h2>
          <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
            {more.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <Link href={`/projects/${p.slug}`} className="group block py-4">
                  <h3 className="font-semibold group-hover:text-accent group-hover:underline">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted">{p.oneLiner}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {other.length > 0 && (
        <section id="other" className="wrap pb-16">
          <h2 className="font-display text-3xl font-bold">Other work</h2>
          <p className="mt-2 text-muted">Coded and infrastructure projects at Logibells Technology Limited.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {other.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="block h-full rounded-lg border border-line bg-surface p-5 hover:border-accent">
                  <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm">{p.primaryOutcome}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <SortingSteps />

      <section id="about" className="wrap py-16">
        <h2 className="font-display text-3xl font-bold">About me</h2>
        <div className={`mt-6 grid items-start gap-8 ${settings?.photo ? "md:grid-cols-[260px_1fr]" : ""}`}>
          {settings?.photo && (
            <Image
              src={urlFor(settings.photo).width(560).height(700).fit("crop").url()}
              alt={NAME}
              width={560}
              height={700}
              sizes="260px"
              className="w-full max-w-[260px] rounded-xl"
            />
          )}
          <div className="prose max-w-[68ch]">{settings?.bio && <PortableText value={settings.bio} />}</div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-display text-2xl font-bold">Experience</h2>
            <Timeline />
          </div>
          <div>
            <h2 className="mb-6 font-display text-2xl font-bold">Skills</h2>
            <dl className="space-y-5">
              {SKILLS.map(([group, list]) => (
                <div key={group}>
                  <dt className="font-semibold text-teal">{group}</dt>
                  <dd>{list}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="contact" className="wrap pb-10 pt-8">
        <div className="rounded-2xl bg-desk p-7 text-on-desk sm:p-12">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Hiring, or have a process worth automating?</h2>
          <p className="mt-3 max-w-xl">Tell me about the role, or what is slow and manual, and I&rsquo;ll tell you how I can help.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`mailto:${email}`} className="btn bg-lime text-on-tint">Email me</a>
            <CopyEmailButton email={email} className="btn border border-on-desk/50" />
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn border border-on-desk/50">LinkedIn</a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="btn border border-on-desk/50">GitHub</a>
          </div>
          <p className="mt-4 break-all text-sm opacity-90">{email}</p>
        </div>
      </section>
    </main>
  );
}
