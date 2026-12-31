import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const item = "flex min-h-11 items-center px-1.5 sm:px-2 hover:text-accent hover:underline underline-offset-4";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg" style={{ viewTransitionName: "site-nav" }}>
      <nav aria-label="Main" className="wrap flex items-center justify-between gap-2 py-2">
        <Link href="/" className="flex min-h-11 items-center font-display text-lg font-bold">
          <span className="min-[360px]:hidden" aria-hidden>JN</span>
          <span className="max-[359px]:sr-only">Johnpaul<span className="max-sm:hidden">&nbsp;Nwokocha</span></span>
        </Link>
        <div className="flex items-center gap-0.5 text-sm font-semibold sm:gap-3">
          <Link href="/#work" className={item}>Work</Link>
          <Link href="/#about" className={`${item} max-sm:hidden`}>About</Link>
          <Link href="/resume" className={item}>Resume</Link>
          <Link href="/#contact" className={item}>Contact</Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
