"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Old links pointed at sections of the home page that now have their own pages.
// The part after # never reaches the server, so this has to run in the browser.
const MOVED = {
  "#projects": "/projects",
  "#more": "/projects?filter=automations",
  "#other": "/projects?filter=other",
  "#about": "/about",
  "#process": "/about#process",
  "#contact": "/contact",
};

export default function HashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const redirect = () => {
      const target = MOVED[window.location.hash];
      if (target) router.replace(target);
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [router]);
  return null;
}
