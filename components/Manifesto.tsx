"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const text = "I write and direct performance ads that behave like films. Real stories, no AI-made footage, cut for the Instagram feed. Then I take the same thinking into campaigns and rooms full of people.";

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.16, 1]);
  return <motion.span style={{ opacity }}>{w} </motion.span>;
}

export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <section className="mx-auto max-w-5xl px-6 py-[22vh]">
      <p ref={ref} className="font-serif text-[clamp(2rem,5vw,4.25rem)] leading-[1.1]">
        {reduce ? text : words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />)}
      </p>
    </section>
  );
}
