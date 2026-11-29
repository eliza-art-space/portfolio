"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const galleryEase = [0.22, 1, 0.36, 1] as const;

/** Restrained fade-up on scroll: opacity 0 → 1, y 16 → 0, 0.6s. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "figure";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, ease: galleryEase, delay }}
    >
      {children}
    </Comp>
  );
}
