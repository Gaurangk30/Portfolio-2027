"use client";
import { useRef } from "react";
import { work } from "@/content/work";
import WorkCard from "./WorkCard";
import Heading from "./Heading";

export default function Reel() {
  const strip = useRef<HTMLDivElement>(null);
  const move = (dir: number) => strip.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  return (
    <section className="py-24">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-6">
        <Heading slate="Scene 03 — The reel" title="Selected work" />
        <div className="mb-14 flex gap-2">
          {[["←", -1, "Previous work"], ["→", 1, "Next work"]].map(([s, d, l]) => (
            <button key={l} onClick={() => move(d as number)} aria-label={l as string} className="size-12 rounded-full border border-bone/25 transition-colors hover:bg-bone hover:text-ink">{s}</button>
          ))}
        </div>
      </div>
      <div ref={strip} data-lenis-prevent-horizontal tabIndex={0} role="region" aria-label="Work reel, scrolls sideways" className="no-bar flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 py-6 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
        {work.map((w) => <WorkCard key={w.id} item={w} />)}
      </div>
    </section>
  );
}
