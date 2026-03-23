"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X, Command } from "lucide-react";

const navLinks = [
  { label: "Mission", href: "#mission" },
  { label: "Journey", href: "#timeline" },
  { label: "Builds", href: "#builds" },
  { label: "Systems", href: "#systems" },
  { label: "Now", href: "#now" },
  { label: "Work", href: "#work" },
];

interface NavbarProps {
  onCommandOpen: () => void;
}

export default function Navbar({ onCommandOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-os-dark/80 backdrop-blur-xl border-b border-white/[0.04]"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex items-center justify-between h-16">
            <a
              href="#hero"
              className="font-mono text-sm tracking-wider text-zinc-300 hover:text-os-accent transition-colors"
            >
              FOUNDER_OS
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={onCommandOpen}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] text-zinc-500 hover:text-zinc-300 hover:border-white/[0.1] transition-all text-xs"
              >
                <Command size={12} />
                <span>K</span>
              </button>
            </div>

            <button
              className="md:hidden text-zinc-400 hover:text-zinc-200 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-os-dark/98 backdrop-blur-xl pt-20 px-6"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-light text-zinc-300 hover:text-os-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onCommandOpen();
                }}
                className="flex items-center gap-2 text-sm text-zinc-500 mt-4"
              >
                <Command size={14} />
                <span>Command Palette</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
