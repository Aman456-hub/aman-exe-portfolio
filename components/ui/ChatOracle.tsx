"use client";

import { useMemo, useState } from "react";

const replies = [
  "Aman's strongest signal is the fusion of biomedical AI curiosity with full-stack execution.",
  "Recruiter note: ask him about IMAGENE, Moodify, BrainyBreakdown, the diabetic breath analyzer patent, and neural rehabilitation research.",
  "Hidden insight: the project map is unusually broad: AI, Java banking simulation, real estate systems, feedback analytics, attendance automation, and productivity tools.",
];

export function ChatOracle({ open, setOpen }: { open: boolean; setOpen: (value: boolean) => void }) {
  const [index, setIndex] = useState(0);
  const reply = useMemo(() => replies[index % replies.length], [index]);

  return (
    <>
      <button onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-40 rounded-full border border-plasma/40 bg-void/70 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.3em] text-plasma shadow-holo backdrop-blur transition hover:text-signal">Ask AMAN.AI</button>
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[min(420px,calc(100vw-40px))] rounded-[2rem] border border-plasma/30 bg-black/84 p-5 shadow-holo backdrop-blur">
          <button onClick={() => setOpen(false)} className="absolute right-4 top-3 font-mono text-xs text-white/50 hover:text-white">close</button>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-aurora">AMAN.AI assistant</p>
          <div className="mt-5 rounded-2xl bg-white/[0.04] p-4 text-sm leading-7 text-white/72">{reply}</div>
          <button onClick={() => setIndex((value) => value + 1)} className="mt-4 rounded-full border border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/64 hover:border-plasma hover:text-plasma">Generate another signal</button>
        </div>
      )}
    </>
  );
}
