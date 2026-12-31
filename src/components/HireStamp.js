"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CONTACT } from "@/lib/site";

// Hidden surprise: type "hire" anywhere, or press the little footer stamp three times.
export default function HireStamp() {
  const dialog = useRef(null);
  const [presses, setPresses] = useState(0);

  const open = () => {
    if (!dialog.current?.open) dialog.current?.showModal();
  };

  useEffect(() => {
    let typed = "";
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
      if (e.target.closest?.("input, textarea, [contenteditable]")) return;
      typed = (typed + e.key.toLowerCase()).slice(-4);
      if (typed === "hire") open();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const press = () => {
    if (presses < 2) return setPresses(presses + 1);
    setPresses(0);
    open();
  };

  return (
    <>
      <button type="button" onClick={press} aria-label="A small rubber stamp" className="grid size-11 place-items-center">
        <span aria-hidden className="size-4 rounded-full border-4 border-double border-teal" style={{ transform: `scale(${1 + presses * 0.35})` }} />
      </button>
      <dialog ref={dialog} aria-labelledby="hire-title" className="m-auto w-[min(92vw,26rem)] rounded-xl bg-surface p-8 text-center text-ink backdrop:bg-desk/85">
        <p className="stamp inline-block text-6xl text-accent motion-safe:animate-[stamp-in_0.45s_cubic-bezier(0.2,1.4,0.4,1)]">Hire</p>
        <h2 id="hire-title" className="mt-6 font-display text-2xl font-bold">You found the stamp</h2>
        <p className="mt-2">Ready to stamp it for real? Here is where to reach me.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${CONTACT.email}`} className="btn-primary">Email me</a>
          <Link href="/resume" onClick={() => dialog.current.close()} className="btn-quiet">Resume</Link>
          <form method="dialog"><button className="btn-quiet">Close</button></form>
        </div>
      </dialog>
    </>
  );
}
