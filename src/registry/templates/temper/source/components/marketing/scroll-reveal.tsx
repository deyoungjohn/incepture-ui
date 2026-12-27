"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { EASE_OUT } from "@tp/components/ui/motion";
import { cn } from "@tp/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 24,
}: ScrollRevealProps) {
  const prefersReduced = useHydratedReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.56, delay, ease: EASE_OUT }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
