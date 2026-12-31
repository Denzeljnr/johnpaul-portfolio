"use client";
import { useRef, useState, ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/image";

export default function FlipCard({ project: p, lead }) {
  const [flipped, setFlipped] = useState(false);
  const front = useRef(null);
  const back = useRef(null);

  const flip = (next, e) => {
    setFlipped(next);
    // Keyboard users follow the card round; detail is 0 for Enter and Space.
    if (e.detail === 0) setTimeout(() => (next ? back : front).current?.focus(), 50);
  };

  return (
    <ViewTransition name={`project-${p.slug}`} share="morph" default="none">
      <article className="flip h-full" data-flipped={flipped} onKeyDown={(e) => e.key === "Escape" && setFlipped(false)}>
        <div className="flip-inner">
          <div inert={flipped} className={`flip-face flip-front relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface ${lead ? "lg:flex-row" : ""}`}>
            {p.coverImage?.asset && (
              <div className={`relative aspect-[16/9] shrink-0 ${lead ? "lg:aspect-auto lg:w-1/2" : ""}`}>
                <Image
                  src={urlFor(p.coverImage).width(1200).height(675).url()}
                  alt=""
                  fill
                  preload={lead}
                  sizes={lead ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 768px) 560px, 100vw"}
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-2">{p.oneLiner}</p>
              <p className="mt-3 text-sm text-muted">{p.tags?.join(", ")}</p>
              <div className="mt-auto pt-5">
                <button
                  ref={front}
                  type="button"
                  onClick={(e) => flip(true, e)}
                  className="btn-primary after:absolute after:inset-0 after:content-['']"
                >
                  Flip for problem and result<span className="sr-only">: {p.title}</span>
                </button>
              </div>
            </div>
          </div>

          <div inert={!flipped} className="flip-face flip-back flex flex-col rounded-xl bg-desk p-5 text-on-desk sm:p-6">
            <h3 className="font-display text-xl font-semibold">{p.title}</h3>
            <h4 className="mt-4 font-bold text-mint">The problem</h4>
            <p className="mt-1 text-sm leading-relaxed">{p.problem}</p>
            <h4 className="mt-4 font-bold text-mint">The result</h4>
            <p className="mt-1 leading-relaxed">{p.primaryOutcome}</p>
            <p className="mt-2 text-sm italic opacity-90">{p.evidence}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-4 text-sm font-semibold underline underline-offset-4">
              <Link href={`/projects/${p.slug}`} className="py-2">Read the full build</Link>
              {p.links?.repo && <a href={p.links.repo} target="_blank" rel="noopener noreferrer" className="py-2">Code</a>}
              {p.links?.workflowJson && <a href={p.links.workflowJson} target="_blank" rel="noopener noreferrer" className="py-2">n8n workflow</a>}
              {p.loomVideo && <a href={p.loomVideo} target="_blank" rel="noopener noreferrer" className="py-2">Walkthrough video</a>}
              <button ref={back} type="button" onClick={(e) => flip(false, e)} className="ml-auto min-h-11 underline">
                Flip back
              </button>
            </div>
          </div>
        </div>
      </article>
    </ViewTransition>
  );
}
