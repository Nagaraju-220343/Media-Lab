"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUpVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Restrained opacity + vertical entrance reveal using transform and opacity only.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={fadeUpVariants}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
