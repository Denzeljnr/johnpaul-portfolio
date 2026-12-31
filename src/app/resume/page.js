import { getSiteSettings } from "@/lib/sanity-queries";
import { EDUCATION, EXPERIENCE, SKILLS } from "@/lib/profile";
import { CONTACT, ROLE } from "@/lib/site";

export const revalidate = 60;
export const metadata = { title: "Resume", alternates: { canonical: "/resume" } };

export default async function ResumePage() {
  const settings = await getSiteSettings();
  const resumeUrl = settings?.resumeFile?.asset?.url;
  const email = settings?.email || CONTACT.email;

  return (
    <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
      <h1 className="font-display text-4xl font-bold">Nwokocha Johnpaul Chukwudubem</h1>
      <p className="mt-2 text-lg font-semibold text-teal">{settings?.tagline || ROLE}</p>
      <p className="text-muted">Abuja, Nigeria</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {resumeUrl && (
          <>
            <a href={`${resumeUrl}?dl=Johnpaul-Nwokocha-resume.pdf`} className="btn-primary">Download PDF</a>
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-quiet">Open PDF</a>
          </>
        )}
        <a href={`mailto:${email}`} className="btn-quiet">Email me</a>
      </div>

      <h2 className="mt-12 font-display text-2xl font-bold">Experience</h2>
      <ol className="mt-4 space-y-6">
        {EXPERIENCE.map((job) => (
          <li key={job.role}>
            <h3 className="font-semibold">{job.role}</h3>
            <p className="text-sm text-muted">{job.place}, {job.when}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 font-display text-2xl font-bold">Education and certificates</h2>
      <ul className="mt-4 space-y-2">{EDUCATION.map((line) => <li key={line}>{line}</li>)}</ul>

      <h2 className="mt-12 font-display text-2xl font-bold">Skills</h2>
      <dl className="mt-4 space-y-4">
        {SKILLS.map(([group, list]) => (
          <div key={group}>
            <dt className="font-semibold">{group}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
