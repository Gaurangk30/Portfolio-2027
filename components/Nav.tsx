"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site } from "@/content/site";

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h.slice(0, -1)));
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 md:px-8">
      <Link href="/" className="flex items-center gap-2 rounded-full bg-ink/70 px-4 py-2 font-dot text-lg font-black backdrop-blur" aria-label={`${site.name}, home`}>
        <span className="size-2 animate-pulse rounded-full bg-rec motion-reduce:animate-none" /> GK
      </Link>
      <nav aria-label="Main" className="hidden rounded-full border border-bone/10 bg-ink/70 p-1 backdrop-blur md:flex">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active(n.href) ? "text-ink" : "text-bone/80 hover:text-bone"}`}>
            {active(n.href) && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-bone" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{n.label}</span>
          </Link>
        ))}
      </nav>
      <button className="relative z-10 rounded-full bg-bone px-4 py-2 text-sm font-semibold text-ink md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" aria-label="Mobile" className="fixed inset-0 flex h-dvh flex-col justify-center gap-2 bg-ink px-8 md:hidden" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}>
            {nav.map((n, i) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined} className={`font-serif text-5xl ${active(n.href) ? "italic text-rec" : ""}`}>
                <span className="mr-3 align-middle font-dot text-sm text-ash">0{i + 1}</span>{n.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
