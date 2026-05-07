"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { dna } from "@/lib/aman-data";

const pct = (value: number) => `${Number(value.toFixed(4))}%`;

export function DigitalDNA() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 420]);

  return (
    <section ref={ref} className="relative z-10 min-h-screen overflow-hidden px-5 py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.55em] text-signal">Digital DNA</p>
          <h2 className="mt-5 font-display text-5xl font-black uppercase leading-none tracking-[-0.06em] md:text-8xl">No skill bars. Only genetic code.</h2>
          <p className="mt-8 font-body text-2xl leading-9 text-white/68">Aman&apos;s toolkit behaves like a rotating strand: languages, frameworks, research instincts, and design taste braided together.</p>
        </div>
        <motion.div style={{ rotate }} className="relative mx-auto h-[42rem] w-full max-w-3xl">
          <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-plasma/20" />
          {dna.map((tech, index) => {
            const angle = (index / dna.length) * Math.PI * 2;
            const x = 50 + Math.cos(angle) * 34;
            const y = 50 + Math.sin(angle) * 42;
            const pairedY = 50 + Math.sin(angle + Math.PI) * 42;
            return (
              <div key={tech}>
                <div className="absolute h-px bg-gradient-to-r from-plasma/10 via-aurora/60 to-plasma/10" style={{ left: pct(Math.min(y, pairedY)), top: pct(x), width: pct(Math.abs(y - pairedY)), transform: "rotate(90deg)", transformOrigin: "left center" }} />
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3 + (index % 4), repeat: Infinity }} className="absolute rounded-full border border-plasma/40 bg-void/80 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-white shadow-holo" style={{ left: pct(x), top: pct(y) }}>
                  {tech}
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
