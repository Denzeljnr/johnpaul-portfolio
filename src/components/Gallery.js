"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/image";

export default function Gallery({ images }) {
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const valid = (images || []).filter((img) => img?.asset);
  if (valid.length === 0) return null;

  const show = (img) => {
    setActive(img);
    dialog.current.showModal();
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {valid.map((img, i) => (
          <figure key={img._key || i}>
            <button type="button" onClick={() => show(img)} className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line">
              <Image
                src={urlFor(img).width(1000).height(640).fit("max").url()}
                alt={img.caption || `Screenshot ${i + 1}, enlarge`}
                width={1000}
                height={640}
                sizes="(min-width: 768px) 352px, 100vw"
                className="aspect-[25/16] w-full bg-surface object-contain"
              />
            </button>
            {img.caption && <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>}
          </figure>
        ))}
      </div>

      {/* A native dialog closes on Escape and returns focus to the thumbnail. */}
      <dialog ref={dialog} onClose={() => setActive(null)} onClick={() => dialog.current.close()} className="m-auto max-h-[92vh] max-w-[94vw] rounded-lg bg-surface p-2 backdrop:bg-desk/90">
        {active && (
          // eslint-disable-next-line @next/next/no-img-element -- full-size view of unknown dimensions
          <img src={urlFor(active).width(2000).url()} alt={active.caption || "Screenshot"} className="max-h-[78vh] w-auto" />
        )}
        <button type="button" className="btn-quiet mx-auto mt-2 flex">Close</button>
      </dialog>
    </>
  );
}
