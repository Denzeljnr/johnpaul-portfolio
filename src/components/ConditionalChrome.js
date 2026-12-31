"use client";
import { usePathname } from "next/navigation";
import Nav from "./Nav";
import Footer from "./Footer";

export default function ConditionalChrome({ children }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return <>{children}</>;

  return (
    <>
      <a href="#content" className="btn-primary sr-only z-50 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <Nav />
      <div id="content">{children}</div>
      <Footer />
    </>
  );
}
