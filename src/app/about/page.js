import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { getSiteSettings } from "@/lib/sanity-queries";
import { urlFor } from "@/sanity/image";
import { EDUCATION, SKILLS } from "@/lib/profile";
import { NAME } from "@/lib/site";
import SortingSteps from "@/components/about/SortingSteps";
import Timeline from "@/components/about/Timeline";

export const revalidate = 60;
export const metadata = {
  title: "About",
  description: `${NAME}: profile, experience, education, skills and how I work.`,
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <main>
      <section className="wrap py-10">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">About me</h1>
        <div className={`mt-8 grid items-start gap-8 ${settings?.photo ? "md:grid-cols-[260px_1fr]" : ""}`}>
          {settings?.photo && (
            <Image
              src={urlFor(settings.photo).width(560).height(700).fit("crop").url()}
              alt={NAME}
              width={560}
              height={700}
              preload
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
            <h2 className="mb-4 mt-12 font-display text-2xl font-bold">Education</h2>
            <ul className="space-y-3">{EDUCATION.map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
        </div>
      </section>

      <SortingSteps />

      <div className="wrap flex flex-wrap justify-center gap-3 pt-6">
        <Link href="/projects" className="btn-primary">See my projects</Link>
        <Link href="/contact" className="btn-quiet">Contact me</Link>
      </div>
    </main>
  );
}
