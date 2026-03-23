"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/portfolio";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const links = [
  { icon: <Github size={16} />, href: siteConfig.github, label: "GitHub" },
  {
    icon: <Linkedin size={16} />,
    href: siteConfig.linkedin,
    label: "LinkedIn",
  },
  { icon: <Twitter size={16} />, href: siteConfig.twitter, label: "Twitter" },
  {
    icon: <Mail size={16} />,
    href: `mailto:${siteConfig.email}`,
    label: "Email",
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative">
      {/* Top accent line */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="h-px bg-gradient-to-r from-transparent via-os-border-light to-transparent" />
      </div>

      {/* Closing statement */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 text-center"
      >
        <p className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-200 mb-4">
          Let&apos;s build something that actually ships.
        </p>
        <p className="text-zinc-500 text-sm mb-8">
          Not just ideas. Not just prototypes. Production systems that move
          businesses forward.
        </p>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel={
                link.href.startsWith("mailto")
                  ? undefined
                  : "noopener noreferrer"
              }
              aria-label={link.label}
              className="p-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] text-zinc-500 hover:text-os-accent hover:border-os-accent/20 transition-all duration-300"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </motion.div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-zinc-700">
            {siteConfig.brand} — {siteConfig.name}
          </span>
          <span className="font-mono text-xs text-zinc-700">
            Built with intention. Deployed to production.
          </span>
        </div>
      </div>
    </footer>
  );
}
