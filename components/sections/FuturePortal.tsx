"use client";

import { motion } from "framer-motion";

const visions = [
  "Building biomedical AI that can move from classroom curiosity into real diagnostic and rehabilitation impact.",
  "Turning systems like the diabetic breath analyzer from patent signal into practical, humane healthcare tools.",
  "Creating generative AI experiences like IMAGENE that make technical systems feel imaginative, visual, and usable.",
  "Growing as an AI/ML engineer who treats innovation as a daily discipline, not a decorative word on a slide.",
];

export function FuturePortal() {
  return (
    <section className="relative z-10 min-h-screen overflow-hidden px-5 py-32">
      <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ember/30 bg-ember/5 blur-sm" />
      <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-plasma/20" />
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.55em] text-ember">Future Vision Portal</p>
        <h2 className="mt-6 font-display text-5xl font-black uppercase leading-none tracking-[-0.07em] md:text-8xl">The ambition is not to join the future. It is to prototype it.</h2>
        <div className="mt-20 grid gap-5 text-left md:grid-cols-2">
          {visions.map((vision, index) => (
            <motion.div key={vision} initial={{ opacity: 0, filter: "blur(14px)", y: 30 }} whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.14, duration: 0.8 }} className="holo-panel rounded-[2rem] p-7 font-body text-2xl leading-9 text-white/76">
              <span className="mb-6 block font-mono text-[10px] uppercase tracking-[0.35em] text-plasma">future vector {index + 1}</span>
              {vision}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
