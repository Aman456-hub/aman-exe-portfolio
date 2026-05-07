"use client";

import { useEffect, useMemo, useState } from "react";

export function HiddenTerminal({ open, setOpen }: { open: boolean; setOpen: (value: boolean) => void }) {
  const commands = useMemo(() => ["accessing /secret/aman", "decrypting project-room", "moodai.trace online", "innovation_level = non_linear", "hint: Shift+S opens the secret room"], []);
  const [history, setHistory] = useState<string[]>(commands.slice(0, 2));

  useEffect(() => {
    if (!open) return;
    const interval = window.setInterval(() => setHistory((items) => commands.slice(0, Math.min(commands.length, items.length + 1))), 650);
    return () => window.clearInterval(interval);
  }, [commands, open]);

  if (!open) return null;
  return (
    <div className="fixed bottom-5 left-5 z-50 w-[min(560px,calc(100vw-40px))] rounded-3xl border border-signal/30 bg-black/86 p-5 font-mono text-sm text-signal shadow-holo backdrop-blur">
      <button onClick={() => setOpen(false)} className="absolute right-4 top-3 text-white/50 hover:text-white">close</button>
      <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-plasma">hidden terminal</p>
      {history.map((line) => <p key={line} className="mb-2">&gt; {line}</p>)}
      <p className="mt-4 animate-pulse">&gt; awaiting next impossible command_</p>
    </div>
  );
}
