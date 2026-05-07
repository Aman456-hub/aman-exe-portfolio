"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const lines = [
  "INITIALIZING AMAN.EXE",
  "loading neural index /projects /research /memories",
  "scanning Biomedical AI ........ 98%",
  "scanning Full-Stack Skills .... 96%",
  "scanning IMAGENE archive ...... 94%",
  "scanning Christ awards ........ rank 1",
  "scanning Creativity ........... anomalous",
  "scanning Patent Signal ........ published",
  "opening digital mind gateway",
];

export function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);

  useEffect(() => {
    const timers = lines.map((line, index) => window.setTimeout(() => setVisibleLines((items) => [...items, line]), 360 * index));
    const done = window.setTimeout(onComplete, 3800);
    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(done);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-void">
        <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative w-[min(760px,90vw)] overflow-hidden rounded-[2rem] border border-plasma/30 bg-black/70 p-7 shadow-holo">
          <div className="absolute inset-x-0 top-0 h-20 animate-scan bg-gradient-to-b from-transparent via-plasma/20 to-transparent" />
          <div className="mb-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.35em] text-aurora/70">
            <span>secure boot</span><span>bios://aman-mind</span>
          </div>
          <div className="space-y-3 font-mono text-sm text-plasma md:text-base">
            {visibleLines.map((line) => (
              <motion.p key={line} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}>
                <span className="text-signal">&gt;</span> {line}
              </motion.p>
            ))}
          </div>
          <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 3.4, ease: "easeInOut" }} className="mt-9 h-1 rounded-full bg-gradient-to-r from-plasma via-aurora to-signal" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
