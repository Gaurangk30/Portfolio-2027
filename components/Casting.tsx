"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { audiences } from "@/content/site";
import Heading from "./Heading";

export default function Casting() {
  const [id, setId] = useState<string | null>(null);
  const a = audiences.find((x) => x.id === id);
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Heading slate="Scene 04 — Casting call" title="Who’s watching?" />
      <p className="mb-6 text-ash">Pick your part. The script changes.</p>
      <div className="flex flex-wrap gap-3" role="group" aria-label="Who are you?">
        {audiences.map((x) => (
          <button key={x.id} aria-pressed={x.id === id} onClick={() => setId(x.id)} className={`rounded-full border px-5 py-3 transition-colors ${x.id === id ? "border-rec bg-rec text-ink" : "border-bone/25 hover:border-bone"}`}>{x.label}</button>
        ))}
      </div>
      <div aria-live="polite" className="mt-8 min-h-80 md:min-h-64">
        <AnimatePresence mode="wait">
          <motion.div key={a?.id ?? "none"} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            {a ? (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl bg-bone p-8 text-ink"><p className="mb-3 text-xs font-bold uppercase tracking-widest">What you get</p><p className="font-serif text-3xl">{a.get}</p></div>
                <div className="rounded-3xl border border-bone/15 p-8"><p className="mb-3 text-xs font-bold uppercase tracking-widest text-ash">What to bring me</p><p className="font-serif text-3xl">{a.bring}</p><Link href="/contact/" className="mt-6 inline-block underline underline-offset-4">Start the conversation →</Link></div>
              </div>
            ) : (
              <p className="rounded-3xl border border-dashed border-bone/20 p-10 text-center font-serif text-3xl text-ash">Your scene is waiting.</p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
