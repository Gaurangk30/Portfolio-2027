"use client";
import { motion, useReducedMotion } from "framer-motion";

// Page transition: a shutter lifts on every route change.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-40 origin-top bg-coal" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} />
      )}
      {children}
    </>
  );
}
