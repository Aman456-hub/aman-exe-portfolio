"use client";

import { motion } from "framer-motion";
import { memories } from "@/lib/aman-data";

export function MemoryChamber() {
  return (
    <section className="relative z-10 min-h-screen overflow-hidden px-5 py-28">
      <div className="absolute left-1/2 top-24 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full border border-plasma/20 opacity-50 blur-[1px]" />
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.55em] text-aurora">Memory Chamber</p>
        <h2 className="mt-5 max-w-4xl font-display text-5xl font-black uppercase leading-none tracking-[-0.06em] md:text-8xl">Memories suspended as holographic evidence.</h2>
        <div className="relative mt-20 grid gap-6 md:grid-cols-3">
          {memories.map(([title, copy], index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 80, rotateX: 18 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: "-120px" }} transition={{ delay: index * 0.08, duration: 0.8 }} whileHover={{ y: -14, rotate: index % 2 ? -2 : 2 }} className="holo-panel group min-h-72 rounded-[2rem] p-6">
              <div className="mb-12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-plasma/70"><span>MEM-{String(index + 1).padStart(2, "0")}</span><span>archived</span></div>
              <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.04em]">{title}</h3>
              <p className="mt-5 text-sm leading-7 text-white/62">{copy}</p>
              <div className="mt-8 h-px bg-gradient-to-r from-transparent via-plasma/70 to-transparent opacity-0 transition group-hover:opacity-100" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
