"use client";

import { useEffect, useRef, useState } from "react";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const oscillator = useRef<OscillatorNode | null>(null);

  useEffect(() => {
    if (!enabled) {
      oscillator.current?.stop();
      oscillator.current = null;
      return;
    }
    const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    ctx.current = ctx.current ?? new AudioCtx();
    const gain = ctx.current.createGain();
    const osc = ctx.current.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 96;
    gain.gain.value = 0.018;
    osc.connect(gain).connect(ctx.current.destination);
    osc.start();
    oscillator.current = osc;
    return () => {
      osc.stop();
    };
  }, [enabled]);

  return <button onClick={() => setEnabled((value) => !value)} className="fixed right-5 top-5 z-50 rounded-full border border-white/10 bg-void/65 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/58 backdrop-blur transition hover:border-plasma hover:text-plasma">sound {enabled ? "on" : "off"}</button>;
}
