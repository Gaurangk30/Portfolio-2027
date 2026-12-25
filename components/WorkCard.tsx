"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { Work } from "@/content/work";

/** Tilts toward the pointer. Becomes a link as soon as the entry has an href. */
export default function WorkCard({ item }: { item: Work }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const Tag = item.href ? "a" : "div";
  return (
    <motion.article
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9);
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 9);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
      className="w-[min(76vw,340px)] shrink-0 snap-center"
    >
      <Tag {...(item.href ? { href: item.href, target: "_blank", rel: "noopener noreferrer" } : {})} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-bone/10" style={{ background: `radial-gradient(120% 90% at 30% 10%, ${item.tone}, #0d0d0d)` }}>
          {item.poster && <img src={item.poster} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />}
          <span className="absolute left-4 top-4 font-dot text-6xl font-black text-bone/90">{item.id}</span>
          <span className="absolute bottom-4 left-4 rounded-full bg-bone px-4 py-2 text-sm font-semibold text-ink">
            {item.href ? <>Watch ↗<span className="sr-only"> (opens in new tab)</span></> : "Link coming soon"}
          </span>
        </div>
        <p className="mt-4 text-xs uppercase tracking-widest text-ash">{item.kind}</p>
        <h3 className="font-serif text-3xl">{item.title}</h3>
        <p className="text-ash">{item.line}</p>
      </Tag>
    </motion.article>
  );
}
