"use client";
import { useState } from "react";

export default function LoomEmbed({ url, title }) {
  const [play, setPlay] = useState(false);
  const embed = url.replace("/share/", "/embed/").split("?")[0];

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-desk text-on-desk">
      {play ? (
        <iframe src={`${embed}?autoplay=1`} title={`Walkthrough of ${title}`} allow="autoplay; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="absolute inset-0 grid place-items-center">
          <span className="btn bg-lime text-on-tint">Play the walkthrough video</span>
        </button>
      )}
    </div>
  );
}
