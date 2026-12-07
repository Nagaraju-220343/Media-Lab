"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { imageRevealVariants, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Selective editorial image reveal using clip-path and a restrained
 * scale-to-normal transition. Use only on key art-directed media assets.
 */
export function ImageReveal({ children, className }: ImageRevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={imageRevealVariants}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}

