"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { motion, useScroll, useTransform } from "framer-motion";
import { BootSequence } from "@/components/sections/BootSequence";
import { MemoryChamber } from "@/components/sections/MemoryChamber";
import { ResearchLab } from "@/components/sections/ResearchLab";
import { DigitalDNA } from "@/components/sections/DigitalDNA";
import { FuturePortal } from "@/components/sections/FuturePortal";
import { EndingTransmission } from "@/components/sections/EndingTransmission";
import { HiddenTerminal } from "@/components/ui/HiddenTerminal";
import { ChatOracle } from "@/components/ui/ChatOracle";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { achievements, profile, universeNodes } from "@/lib/aman-data";

const CosmicUniverse = dynamic(() => import("@/components/three/CosmicUniverse"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,.12),transparent_45%)]" />,
});

export function AmanExperience() {
  const [booted, setBooted] = useState(false);
  const [activeNode, setActiveNode] = useState("projects");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [oracleOpen, setOracleOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const transmissionOpacity = useTransform(scrollYProgress, [0.68, 0.78, 0.9], [0, 1, 0]);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.85, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (event.ctrlKey && key === "`") setTerminalOpen((value) => !value);
      if (event.shiftKey && key === "a") setOracleOpen((value) => !value);
      if (event.shiftKey && key === "s") document.getElementById("secret-room")?.scrollIntoView({ behavior: "smooth" });
      if (event.shiftKey && key === "m") document.body.classList.toggle("matrix-breach");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = useMemo(() => universeNodes.find((node) => node.id === activeNode) ?? universeNodes[0], [activeNode]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-void text-white scanlines">
      <div className="fixed inset-0 z-0 cyber-grid opacity-40" />
      <div className="fixed inset-0 z-0 noise opacity-[0.055]" />
      <div className="fixed left-5 top-5 z-50 hidden rounded-full border border-plasma/30 bg-void/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.4em] text-plasma backdrop-blur md:block">
        AMAN.EXE / neural navigation active
      </div>
      <SoundToggle />
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-5 pt-24">
        <div className="absolute inset-0 z-0">
          {booted && <CosmicUniverse activeNode={activeNode} setActiveNode={setActiveNode} />}
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: booted ? 1 : 0, y: booted ? 0 : 30 }} transition={{ duration: 1.2 }} className="pointer-events-none relative z-10 mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1fr_380px]">
          <div className="self-end pb-12">
            <p className="font-mono text-xs uppercase tracking-[0.7em] text-aurora/80">Entering living digital mind</p>
            <h1 className="mt-5 max-w-4xl font-display text-6xl font-black uppercase leading-[0.86] tracking-[-0.08em] text-holo md:text-8xl lg:text-9xl">
              AMAN.EXE
            </h1>
            <p className="mt-7 max-w-2xl font-body text-2xl text-white/76 md:text-3xl">
              This is not a portfolio. It is a navigable intelligence layer built from {profile.name}&apos;s AI projects, biomedical research signal, internships, and builder instincts.
            </p>
            <p className="mt-5 max-w-xl font-mono text-[11px] uppercase leading-6 tracking-[0.28em] text-aurora/70">{profile.headline}</p>
          </div>
          <div className="pointer-events-auto holo-panel rounded-[2rem] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-plasma/70">Selected neural body</div>
            <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.04em]">{active.title}</h2>
            <p className="mt-4 text-sm leading-7 text-white/68">{active.detail}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {universeNodes.map((node) => (
                <button key={node.id} onClick={() => setActiveNode(node.id)} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.2em] text-white/70 transition hover:border-plasma/60 hover:text-plasma">
                  {node.label}
                </button>
              ))}
            </div>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-white/42">Shortcuts: Ctrl+` terminal / Shift+A oracle / Shift+S secret / Shift+M matrix</p>
          </div>
        </motion.div>
      </section>
      <MemoryChamber />
      <ResearchLab />
      <DigitalDNA />
      <FuturePortal />
      <motion.section style={{ opacity: transmissionOpacity }} className="pointer-events-none fixed inset-0 z-30 grid place-items-center bg-void/70 px-6 text-center backdrop-blur-sm">
        <div className="max-w-5xl font-display text-4xl font-black uppercase leading-tight tracking-[-0.05em] text-white md:text-7xl">
          You are not hiring a student.<br />You are witnessing the early build of a future innovator.
        </div>
      </motion.section>
      <section id="secret-room" className="relative z-10 mx-auto min-h-[70vh] max-w-6xl px-5 py-28">
        <div className="holo-panel rounded-[2.5rem] p-8 md:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.45em] text-signal">Achievement vault unlocked</p>
          <h2 className="mt-5 font-display text-5xl font-black uppercase tracking-[-0.06em] md:text-7xl">Proof of trajectory</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {achievements.map((achievement) => <p key={achievement} className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 text-sm leading-7 text-white/70">{achievement}</p>)}
          </div>
        </div>
      </section>
      <EndingTransmission />
      <HiddenTerminal open={terminalOpen} setOpen={setTerminalOpen} />
      <ChatOracle open={oracleOpen} setOpen={setOracleOpen} />
    </main>
  );
}


