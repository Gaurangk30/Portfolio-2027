"use client";
import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Clapper from "./Clapper";
import { site } from "@/content/site";

/** Synthesised wooden clap, so there is no audio file to load. Only plays on a user's click. */
function snap() {
  const ac = new AudioContext();
  const buf = ac.createBuffer(1, ac.sampleRate * 0.12, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.012));
  const s = ac.createBufferSource();
  s.buffer = buf;
  s.connect(ac.destination);
  s.onended = () => ac.close();
  s.start();
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [take, setTake] = useState(1);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Timeline: 0–.38 stick shuts, .38 flash, .45–.8 push through the slate, .65–1 the scene opens.
  const scrollAngle = useTransform(p, [0, 0.12, 0.38], [-24, -24, 0]);
  const tap = useMotionValue(0); // extra closing from a click
  const angle = useTransform(() => Math.min(0, scrollAngle.get() + tap.get()));
  const flash = useTransform(p, [0.375, 0.39, 0.45], [0, 0.85, 0]);
  const scale = useTransform(p, [0.45, 0.82], [1, 7]);
  const slateFade = useTransform(p, [0.62, 0.78], [1, 0]);
  const bars = useTransform(p, [0.38, 0.6], ["0vh", "9vh"]);
  const hint = useTransform(p, [0, 0.1], [1, 0]);
  const scene = useTransform(p, [0.7, 0.85], [0, 1]);
  const sceneY = useTransform(p, [0.7, 0.9], [60, 0]);

  const [inside, setInside] = useState(false);
  useMotionValueEvent(p, "change", (v) => setInside(v > 0.7));

  const clap = () => {
    snap();
    setTake((t) => t + 1);
    animate(tap, [0, -scrollAngle.get(), -scrollAngle.get(), 0], { duration: 0.55, times: [0, 0.2, 0.6, 1] });
  };

  if (reduce)
    return (
      <section className="dots flex min-h-dvh flex-col items-center justify-center gap-10 px-6 py-24">
        <h1 className="sr-only">{site.name}, {site.role} at {site.company}</h1>
        <div className="w-full max-w-xl"><Clapper angle={0} take={take} onClap={clap} /></div>
        <p className="max-w-2xl text-center font-serif text-4xl">Stories that sell, without feeling like they’re selling.</p>
      </section>
    );

  return (
    <section ref={ref} className="relative h-[320vh]" aria-label="Opening scene">
      <h1 className="sr-only">{site.name}, {site.role} at {site.company}</h1>
      <div className="sticky top-0 flex h-dvh items-center justify-center overflow-hidden">
        <div aria-hidden className="dots absolute inset-0" />
        <div aria-hidden className="absolute left-1/2 top-1/2 size-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,#ff3b2f22,transparent)]" />

        <motion.div style={{ scale, opacity: slateFade, pointerEvents: inside ? "none" : "auto" }} inert={inside} className="relative w-[min(86vw,620px,92vh)] origin-[50%_62%] pt-[6vh]">
          <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <Clapper angle={angle} take={take} onClap={clap} />
          </motion.div>
        </motion.div>

        <motion.div style={{ opacity: scene, y: sceneY }} className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="mb-6 font-dot font-bold uppercase tracking-[0.3em] text-rec">Scene 01 — Interior, my head</p>
          <p className="max-w-4xl font-serif text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95]">Stories that sell, <em className="text-ash">without feeling like they’re selling.</em></p>
        </motion.div>

        <motion.p aria-hidden style={{ opacity: hint }} className="absolute bottom-[5vh] font-dot text-sm font-bold uppercase tracking-[0.3em] text-ash">Scroll to clap ↓</motion.p>
        <motion.div aria-hidden style={{ height: bars }} className="absolute inset-x-0 top-0 bg-black" />
        <motion.div aria-hidden style={{ height: bars }} className="absolute inset-x-0 bottom-0 bg-black" />
        <motion.div aria-hidden style={{ opacity: flash }} className="pointer-events-none absolute inset-0 bg-bone" />
      </div>
    </section>
  );
}
