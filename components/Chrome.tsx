"use client";
import { useEffect, useState } from "react";
import { useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import Lenis from "lenis";

/** Smooth scroll, the running timecode, and the keyboard easter egg. */
export default function Chrome() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [frames, setFrames] = useState(0);
  const [egg, setEgg] = useState("");
  useMotionValueEvent(scrollY, "change", (y) => setFrames(Math.round(y / 6)));

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, [reduce]);

  useEffect(() => {
    console.log("%c● REC  You read the console. Type “action” on the page.", "color:#ff3b2f;font-size:14px");
    let typed = "";
    let t: ReturnType<typeof setTimeout>;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-6);
      const msg = typed === "action" ? "And… ACTION. You found a hidden take." : typed.endsWith("cut") ? "CUT. Lovely. Let’s go again." : "";
      if (!msg) return;
      setEgg(msg);
      clearTimeout(t);
      t = setTimeout(() => setEgg(""), 2800);
    };
    addEventListener("keydown", onKey);
    return () => { removeEventListener("keydown", onKey); clearTimeout(t); };
  }, []);

  const p = (n: number) => String(n).padStart(2, "0");
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed bottom-4 right-4 z-30 hidden md:block font-dot text-sm font-bold text-bone mix-blend-difference">
        TC 00:{p(Math.floor(frames / 1440) % 60)}:{p(Math.floor(frames / 24) % 60)}:{p(frames % 24)}
      </div>
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-14 z-50 flex justify-center px-4">
        {egg && <p className="rounded-full bg-rec px-5 py-2 text-sm font-semibold text-ink">{egg}</p>}
      </div>
    </>
  );
}
