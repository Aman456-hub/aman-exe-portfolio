"use client";

import { motion } from "framer-motion";
import { contactLinks, profile } from "@/lib/aman-data";

export function EndingTransmission() {
  return (
    <section className="relative z-10 grid min-h-screen place-items-center overflow-hidden px-5 py-28 text-center">
      <motion.div initial={{ scale: 1.25, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,.18),transparent_44%),radial-gradient(circle_at_center,rgba(255,95,31,.08),transparent_62%)]" />
      <div className="relative z-10 max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.55em] text-aurora">End of transmission</p>
        <h2 className="mt-6 font-display text-6xl font-black uppercase leading-none tracking-[-0.08em] md:text-9xl">Connect with Aman</h2>
        <p className="mx-auto mt-8 max-w-2xl font-body text-2xl text-white/68">The universe zooms out. The signal remains. If the work resonated, open a channel with {profile.name} from {profile.location}.</p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {contactLinks.map((link) => <a key={link.label} href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"} rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"} className="rounded-full border border-plasma/30 bg-white/[0.03] px-7 py-4 font-mono text-xs uppercase tracking-[0.28em] text-white/76 transition hover:border-signal hover:text-signal">{link.label}</a>)}
        </div>
      </div>
    </section>
  );
}
