"use client";
import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import useMediaQuery from "@/components/useMediaQuery";
import { EXPERIENCE } from "@/lib/profile";

export default function Timeline() {
  const ref = useRef(null);
  const moving = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });

  return (
    <div ref={ref} className="relative pl-7">
      <div aria-hidden className="absolute inset-y-1 left-1 w-0.5 bg-line" />
      <motion.div aria-hidden style={moving ? { scaleY: scrollYProgress } : undefined} className="absolute inset-y-1 left-1 w-0.5 origin-top bg-accent" />
      <ol className="space-y-8">
        {EXPERIENCE.map((job) => (
          <li key={job.role} className="relative">
            <span aria-hidden className="absolute -left-7 top-1.5 size-2.5 rounded-full bg-accent" />
            <h3 className="font-display text-xl font-semibold">{job.role}</h3>
            <p className="text-sm text-muted">{job.place}, {job.when}</p>
            <p className="mt-1">{job.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
