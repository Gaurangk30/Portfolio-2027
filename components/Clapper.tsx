"use client";
import { motion, type MotionValue } from "framer-motion";
import { site } from "@/content/site";

const Field = ({ k, v, big, className = "" }: { k: string; v: string; big?: boolean; className?: string }) => (
  <div className={`border-bone/25 px-[4cqw] py-[2.2cqw] ${className}`}>
    <div className="font-dot text-[2.4cqw] font-bold uppercase tracking-widest text-ash">{k}</div>
    <div className={big ? "font-serif text-[10.5cqw] leading-none" : "text-[4cqw] font-semibold uppercase leading-tight"}>{v}</div>
  </div>
);

/** The slate. `angle` drives the top stick: negative is open, 0 is shut. */
export default function Clapper({ angle, take, onClap }: { angle: MotionValue<number> | number; take: number; onClap: () => void }) {
  return (
    <button type="button" onClick={onClap} aria-label="Clap the slate" className="group block w-full cursor-pointer text-left [container-type:inline-size]">
      <motion.div aria-hidden style={{ rotate: angle, transformOrigin: "0% 100%" }} className="stripes relative z-10 h-[9cqw] rounded-t-[1.5cqw] border border-bone/30">
        <span className="absolute -bottom-[1.5cqw] left-[1cqw] size-[3cqw] rounded-full border border-ink bg-ash" />
      </motion.div>
      <div aria-hidden className="stripes mt-[0.6cqw] h-[6cqw] -scale-x-100 border border-bone/30" />
      <div className="rounded-b-[2cqw] border border-bone/30 bg-coal shadow-2xl shadow-black">
        <Field k="Director" v={site.name} big className="border-b" />
        <div className="grid grid-cols-2">
          <Field k="Production" v={site.company} className="border-b border-r" />
          <Field k="Role" v={site.role} className="border-b" />
        </div>
        <div className="grid grid-cols-3">
          <Field k="Scene" v="01" className="border-r" />
          <Field k="Take" v={String(take).padStart(2, "0")} className="border-r" />
          <Field k="Sound" v="Click" />
        </div>
      </div>
    </button>
  );
}
