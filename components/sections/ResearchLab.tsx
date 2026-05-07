"use client";

import { motion } from "framer-motion";
import { experiments } from "@/lib/aman-data";

function NeuralGraph() {
  const dots = Array.from({ length: 18 }, (_, index) => ({
    left: `${8 + ((index * 23) % 84)}%`,
    top: `${10 + ((index * 37) % 78)}%`,
  }));
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[2rem] opacity-70">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 320" preserveAspectRatio="none">
        {Array.from({ length: 16 }, (_, index) => (
          <motion.path key={index} d={`M ${20 + index * 31} ${40 + (index % 5) * 42} C 180 ${index * 13}, 280 ${320 - index * 9}, 480 ${70 + (index % 6) * 34}`} stroke="rgba(0,240,255,.22)" strokeWidth="1" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.6, delay: index * 0.04 }} />
        ))}
      </svg>
      {dots.map((dot, index) => <span key={index} className="absolute h-2 w-2 rounded-full bg-aurora shadow-[0_0_18px_#7cffd4]" style={dot} />)}
    </div>
  );
}

export function ResearchLab() {
  return (
    <section className="relative z-10 px-5 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.55em] text-plasma">Project and Research Lab</p>
            <h2 className="mt-5 font-display text-5xl font-black uppercase leading-none tracking-[-0.06em] md:text-8xl">Every build becomes a classified experiment.</h2>
          </div>
          <p className="font-body text-2xl leading-9 text-white/68">AI prototypes, Java systems, full-stack products, database workflows, and healthcare research open like lab files instead of ordinary project cards.</p>
        </div>
        <div className="mt-16 grid gap-7">
          {experiments.map((experiment, index) => (
            <motion.article key={experiment.name} initial={{ opacity: 0, x: index % 2 ? 80 : -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-130px" }} transition={{ duration: 0.85 }} className="holo-panel relative min-h-[22rem] overflow-hidden rounded-[2rem] p-7 md:p-10">
              <NeuralGraph />
              <div className="relative z-10 grid gap-8 md:grid-cols-[220px_1fr_260px] md:items-center">
                <div className="font-mono uppercase tracking-[0.25em] text-plasma">
                  <div className="text-xs opacity-70">{experiment.code}</div>
                  <div className="mt-5 text-[10px] text-signal">{experiment.status}</div>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/45">{experiment.type}</p>
                  <h3 className="mt-4 font-display text-4xl font-black uppercase tracking-[-0.05em] md:text-6xl">{experiment.name}</h3>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">{experiment.copy}</p>
                  {"github" in experiment && experiment.github ? (
                    <a href={experiment.github} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full border border-plasma/40 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.28em] text-plasma transition hover:border-signal hover:text-signal">
                      Open source trace
                    </a>
                  ) : null}
                </div>
                <div className="space-y-3">
                  {experiment.metrics.map((metric) => <div key={metric} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">{metric}</div>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
