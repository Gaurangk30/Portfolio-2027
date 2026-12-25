"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { lenses } from "@/content/site";
import Heading from "./Heading";

const shapes = ["50% 50% 50% 50%", "8% 8% 8% 8%", "50% 8% 50% 8%"];
const colours = ["#ff3b2f", "#efebe3", "#6d8cff"];

export default function Lenses() {
  const [i, setI] = useState(0);
  const l = lenses[i];
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Heading slate="Scene 02 — Switch the lens" title="How I think" />
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="flex flex-col items-start" role="group" aria-label="Choose a lens">
          {lenses.map((x, n) => (
            <button key={x.id} aria-pressed={n === i} onClick={() => setI(n)} onMouseEnter={() => setI(n)} className={`py-1 text-left font-serif text-[clamp(2.5rem,6vw,5rem)] leading-tight transition-all duration-500 ${n === i ? "translate-x-4 italic text-bone" : "text-bone/45"}`}>{x.word}</button>
          ))}
        </div>
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-bone/10 bg-coal p-10">
          <motion.div aria-hidden className="absolute size-2/3 opacity-25 blur-2xl" animate={{ borderRadius: shapes[i], backgroundColor: colours[i], rotate: i * 120 }} transition={{ type: "spring", stiffness: 60, damping: 14 }} />
          <AnimatePresence mode="wait">
            <motion.div key={l.id} aria-live="polite" className="relative text-center" initial={{ opacity: 0, y: 20, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
              <p className="font-serif text-4xl">{l.line}</p>
              <p className="mt-5 text-ash">{l.note}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
