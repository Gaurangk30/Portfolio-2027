"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function Heading({ slate, title }: { slate: string; title: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="mb-12">
      <p className="mb-3 font-dot text-sm font-bold uppercase tracking-[0.3em] text-rec">{slate}</p>
      <div className="overflow-hidden pb-2">
        <motion.h2 className="font-serif text-[clamp(3rem,8vw,6.5rem)] leading-none" initial={reduce ? false : { y: "105%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>{title}</motion.h2>
      </div>
    </div>
  );
}
