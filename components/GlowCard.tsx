"use client";

import { useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "button";
  onClick?: () => void;
}

export default function GlowCard({
  children,
  className,
  as = "div",
  onClick,
}: GlowCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      ref.current.style.setProperty(
        "--glow-x",
        `${e.clientX - rect.left}px`
      );
      ref.current.style.setProperty(
        "--glow-y",
        `${e.clientY - rect.top}px`
      );
    },
    []
  );

  const classes = cn(
    "glow-card os-panel os-panel-hover rounded-xl",
    className
  );

  if (as === "button") {
    return (
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        onMouseMove={handleMouseMove}
        onClick={onClick}
        className={classes}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={classes}
    >
      {children}
    </div>
  );
}
