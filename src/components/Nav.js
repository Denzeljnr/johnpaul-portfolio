"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const TABS = [
  ["/", "Home"],
  ["/projects", "Projects"],
  ["/about", "About"],
  ["/resume", "Resume"],
  ["/contact", "Contact"],
];

export default function Nav() {
  const pathname = usePathname();
  // Remembering which page the menu was opened on closes it after any navigation.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  const tabs = TABS.map(([href, label]) => {
    const current = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return (
      <li key={href}>
        <Link
          href={href}
          onClick={close}
          aria-current={current ? "page" : undefined}
          className="flex min-h-11 items-center px-3 underline-offset-8 hover:text-accent hover:underline aria-[current=page]:text-accent aria-[current=page]:underline aria-[current=page]:decoration-2 max-sm:aria-[current=page]:rounded-md max-sm:aria-[current=page]:bg-surface"
        >
          {label}
        </Link>
      </li>
    );
  });

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-bg"
      style={{ viewTransitionName: "site-nav" }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        close();
        e.currentTarget.querySelector("[aria-controls]")?.focus();
      }}
    >
      <nav aria-label="Main" className="wrap flex flex-wrap items-center justify-between gap-x-2 py-2">
        <Link href="/" onClick={close} className="mr-auto flex min-h-11 items-center font-display text-lg font-bold">
          Johnpaul<span className="max-[359px]:sr-only">&nbsp;Nwokocha</span>
        </Link>
        <ul className="flex items-center gap-1 text-sm font-semibold max-sm:hidden">{tabs}</ul>
        <ThemeToggle />
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenOn(open ? null : pathname)}
          className="min-h-11 rounded-md border border-line bg-surface px-3 text-sm font-semibold sm:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        <ul id="mobile-menu" hidden={!open} className="w-full pt-2 font-semibold sm:hidden">{tabs}</ul>
      </nav>
    </header>
  );
}
