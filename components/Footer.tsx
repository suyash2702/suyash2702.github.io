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
      {/* Section divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="section-divider" />
      </div>

      {/* Closing statement */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-200 mb-4"
        >
          Let&apos;s build something that actually ships.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-zinc-500 text-sm mb-8"
        >
          Not just ideas. Not just prototypes. Production systems that move
          businesses forward.
        </motion.p>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel={
                link.href.startsWith("mailto")
                  ? undefined
                  : "noopener noreferrer"
              }
              aria-label={link.label}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="p-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] text-zinc-500 hover:text-os-accent hover:border-os-accent/20 hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.2)] transition-all duration-300"
            >
              {link.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-zinc-700 flex items-center gap-2">
            <span className="status-dot" />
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
