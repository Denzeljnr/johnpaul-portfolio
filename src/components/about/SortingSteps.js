"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import useMediaQuery from "@/components/useMediaQuery";

const STEPS = [
  ["Map the manual process", "Start with the real workflow: who does what, where data gets re-typed and where things get missed.", "bg-mint"],
  ["Design the flow and agents", "Decide what stays rule-based and what needs an AI agent, and give each agent one clear job.", "bg-sky"],
  ["Build and connect the tools", "n8n, APIs, Google Workspace, Supabase, or C# when the logic needs real code.", "bg-lime"],
  ["Test, harden, document", "Break it on purpose, add duplicate protection, retries and logging, then write down how it works.", "bg-mint"],
];
const TILT = [-9, 7, -5, 10];

function Sheet({ n, title, text, tint, style }) {
  return (
    <motion.li style={style} className={`rounded-md p-6 text-on-tint shadow-lg ${tint}`}>
      <span className="font-display text-4xl font-bold">{n}</span>
      <h3 className="mt-3 font-display text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed">{text}</p>
    </motion.li>
  );
}

// Wide screens: a messy pile that sorts itself into a row while the section is pinned.
function Pinned({ step, i, progress }) {
  const range = [0.05 + i * 0.12, 0.45 + i * 0.15];
  const x = useTransform(progress, range, [`${(1.5 - i) * 100}%`, "0%"]);
  const y = useTransform(progress, range, [i * 14 - 20, 0]);
  const rotate = useTransform(progress, range, [TILT[i], 0]);
  return <Sheet n={i + 1} title={step[0]} text={step[1]} tint={step[2]} style={{ x, y, rotate, zIndex: 4 - i }} />;
}

// Phones: each sheet straightens as it arrives.
function Arriving({ step, i }) {
  const ref = useRef(null);
  const moving = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 55%"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [TILT[i] / 2, 0]);
  const x = useTransform(scrollYProgress, [0, 1], [i % 2 ? 40 : -40, 0]);
  return (
    <div ref={ref}>
      <ul><Sheet n={i + 1} title={step[0]} text={step[1]} tint={step[2]} style={moving ? { rotate, x } : undefined} /></ul>
    </div>
  );
}

export default function SortingSteps() {
  const ref = useRef(null);
  const pinned = useMediaQuery("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const heading = <h2 className="font-display text-3xl font-bold sm:text-4xl">From messy process to working system</h2>;

  return (
    <section id="process" ref={ref} className={pinned ? "h-[240vh]" : "py-16"}>
      {pinned ? (
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="wrap">
            {heading}
            <ol className="mt-12 grid grid-cols-4 gap-5">
              {STEPS.map((s, i) => <Pinned key={s[0]} step={s} i={i} progress={scrollYProgress} />)}
            </ol>
          </div>
        </div>
      ) : (
        <div className="wrap overflow-x-clip">
          {heading}
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {STEPS.map((s, i) => <Arriving key={s[0]} step={s} i={i} />)}
          </div>
        </div>
      )}
    </section>
  );
}
