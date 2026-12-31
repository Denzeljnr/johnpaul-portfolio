"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import useMediaQuery from "@/components/useMediaQuery";

// A tinted folder that widens to the full page as you scroll into it.
export default function FolderScene({ children, id }) {
  const ref = useRef(null);
  const moving = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 20%"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0% 6% 0% 6% round 32px)", "inset(0% 0% 0% 0% round 0px)"]);

  return (
    <section ref={ref} id={id} className="relative py-16 sm:py-24">
      <motion.div aria-hidden style={moving ? { clipPath } : undefined} className="absolute inset-0 bg-sky/45 dark:bg-desk/40" />
      <div className="wrap relative">{children}</div>
    </section>
  );
}
