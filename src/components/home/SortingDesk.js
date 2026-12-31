"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import useMediaQuery from "@/components/useMediaQuery";

const DOCS = [
  { id: "referral", name: "Clinic referral", tint: "bg-mint", stamp: "Routed", slug: "ai-medical-document-processing-system",
    steps: ["Gemini reads the patient details and results.", "The file goes to the right Drive folder and the record is updated.", "Anything urgent is flagged to a doctor."] },
  { id: "alert", name: "Server alert", tint: "bg-sky", stamp: "Diagnosed", slug: "ai-incident-response-agent",
    steps: ["Logs, deployments and database events are pulled together.", "Gemini proposes a likely cause with its evidence.", "Code calculates how confident to be."] },
  { id: "cv", name: "CV and job ad", tint: "bg-lime", stamp: "Rewritten", slug: "multi-agent-ai-cv-optimizer",
    steps: ["Agents read the CV and the job description.", "The CV is rebuilt around the role.", "Out come an ATS score and a cover letter."] },
  { id: "offer", name: "Purchase offer", tint: "bg-surface", stamp: "Scored", slug: "ai-real-estate-document-processing-system",
    steps: ["Key terms are pulled from the email.", "The offer is compared with the asking price.", "It gets a priority score and the right agent hears about it."] },
  { id: "question", name: "Research question", tint: "bg-sky", stamp: "Checked", slug: "multi-agent-research-system",
    steps: ["One agent gathers sources.", "A critic checks that they support the claims.", "Only then is the report written."] },
];

export default function SortingDesk() {
  const [doc, setDoc] = useState(null);
  const slot = useRef(null);
  const dragged = useRef(false);
  const canDrag = useMediaQuery("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");

  const drop = (item, point) => {
    const box = slot.current.getBoundingClientRect();
    const x = point.x - window.scrollX;
    const y = point.y - window.scrollY;
    if (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom) setDoc(item);
  };

  return (
    <div className="rounded-2xl bg-desk p-4 text-on-desk sm:p-6">
      <p id="desk-help" className="font-display text-xl">Put a document through my desk</p>
      <p className="mt-1 text-sm opacity-90">
        {canDrag ? "Drag one into the reader, or click it." : "Choose one to send it to the reader."} Made-up samples; nothing is sent.
      </p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-labelledby="desk-help">
        {DOCS.map((item, i) => (
          <li key={item.id}>
            <motion.button
              type="button"
              drag={canDrag}
              dragSnapToOrigin
              whileDrag={{ scale: 1.08, rotate: 4, zIndex: 20 }}
              onPointerDown={() => (dragged.current = false)}
              onDragStart={() => (dragged.current = true)}
              onDragEnd={(_, info) => drop(item, info.point)}
              onClick={(e) => (e.detail === 0 || !dragged.current) && setDoc(item)}
              aria-pressed={doc?.id === item.id}
              style={{ rotate: [-3, 2, -1, 3, -2][i] }}
              className={`relative min-h-11 rounded-sm px-3 py-2 text-sm font-semibold shadow-md ${item.tint} ${item.tint === "bg-surface" ? "text-ink" : "text-on-tint"} ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} aria-pressed:outline-2 aria-pressed:outline-on-desk`}
            >
              {item.name}
            </motion.button>
          </li>
        ))}
      </ul>

      <div ref={slot} className="mt-5">
        <div aria-hidden className="mx-auto h-3 w-4/5 rounded-full bg-on-tint" />
        <div aria-live="polite" className="min-h-64 overflow-hidden px-2">
          <AnimatePresence mode="wait" initial={false}>
            {doc ? (
              <motion.div
                key={doc.id}
                initial={still ? false : { y: "-100%" }}
                animate={{ y: 0 }}
                exit={still ? undefined : { y: 30, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                className="rounded-b-md bg-surface p-4 text-ink"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-display text-lg font-semibold">{doc.name}</p>
                  <motion.span
                    initial={still ? false : { scale: 2.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.55, type: "spring", stiffness: 420, damping: 22 }}
                    className="shrink-0"
                  >
                    <span className="stamp inline-block text-sm text-accent">{doc.stamp}</span>
                  </motion.span>
                </div>
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
                  {doc.steps.map((s, i) => (
                    <motion.li key={s} initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.25 }}>
                      {s}
                    </motion.li>
                  ))}
                </ol>
                <Link href={`/projects/${doc.slug}`} className="link mt-3 inline-block py-2 text-sm">Open the real build</Link>
              </motion.div>
            ) : (
              <motion.p key="empty" exit={{ opacity: 0 }} className="pt-10 text-center text-sm opacity-80">
                The reader is waiting.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
