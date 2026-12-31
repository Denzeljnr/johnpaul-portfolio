import Link from "next/link";
import { getSiteSettings } from "@/lib/sanity-queries";
import { CONTACT, NAME } from "@/lib/site";
import CopyEmailButton from "@/components/CopyEmailButton";

export const revalidate = 60;
export const metadata = {
  title: "Contact",
  description: `Email, LinkedIn and GitHub for ${NAME}. Open to roles and projects.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const email = settings?.email || CONTACT.email;
  const linkedin = settings?.linkedin || CONTACT.linkedin;

  return (
    <main className="wrap py-10">
      <div className="rounded-2xl bg-desk p-7 text-on-desk sm:p-12">
        <h1 className="font-display text-3xl font-bold sm:text-5xl">Hiring, or have a process worth automating?</h1>
        <p className="mt-4 max-w-xl">Tell me about the role, or what is slow and manual, and I&rsquo;ll tell you how I can help.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={`mailto:${email}`} className="btn bg-lime text-on-tint">Email me</a>
          <CopyEmailButton email={email} className="btn border border-on-desk/50" />
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn border border-on-desk/50">LinkedIn</a>
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="btn border border-on-desk/50">GitHub</a>
        </div>
        <p className="mt-4 break-all text-sm">{email}</p>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl font-bold">For a role</h2>
          <p className="mt-2">Send the job description and where the role is based. My experience and skills are on my resume.</p>
          <Link href="/resume" className="link mt-3 inline-block py-2">Read my resume</Link>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold">For a project</h2>
          <p className="mt-2">Tell me what the task is, how often it happens and which tools you already use.</p>
          <Link href="/projects" className="link mt-3 inline-block py-2">See what I have built</Link>
        </section>
      </div>
      <p className="mt-8 text-muted">I am based in Abuja, Nigeria.</p>
    </main>
  );
}
