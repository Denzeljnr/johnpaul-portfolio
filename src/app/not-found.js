import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap py-24 text-center">
      <p className="stamp inline-block text-3xl text-accent">Misfiled</p>
      <h1 className="mt-6 font-display text-4xl font-bold">That page is not here</h1>
      <p className="mt-3">The link may be old or mistyped.</p>
      <Link href="/projects" className="btn-primary mt-8">See my work</Link>
    </main>
  );
}
