"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import BootSequence from "@/components/BootSequence";
import Particles from "@/components/Particles";
import Hero from "@/components/Hero";
import CredibilityStrip from "@/components/CredibilityStrip";
import MissionControl from "@/components/MissionControl";
import CareerTimeline from "@/components/CareerTimeline";
import FeaturedBuilds from "@/components/FeaturedBuilds";
import SystemsIThinkIn from "@/components/SystemsIThinkIn";
import NowRunning from "@/components/NowRunning";
import WorkWithMe from "@/components/WorkWithMe";
import Footer from "@/components/Footer";

export default function Home() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [booted, setBooted] = useState(false);
  const [showBoot, setShowBoot] = useState(true);

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);
  const handleBootComplete = useCallback(() => {
    setBooted(true);
    setTimeout(() => setShowBoot(false), 600);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Boot sequence overlay */}
      <AnimatePresence>{showBoot && <BootSequence onComplete={handleBootComplete} />}</AnimatePresence>

      {/* Noise texture — always on */}
      <div className="noise-overlay" />

      {/* Ambient particles */}
      {booted && <Particles count={20} />}

      {/* Main site */}
      <Navbar onCommandOpen={openCommand} />
      <CommandPalette open={commandOpen} onClose={closeCommand} />
      <main>
        <Hero />
        <CredibilityStrip />
        <MissionControl />
        <CareerTimeline />
        <FeaturedBuilds />
        <SystemsIThinkIn />
        <NowRunning />
        <WorkWithMe />
      </main>
      <Footer />
    </>
  );
}
