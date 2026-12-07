"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { MOTION_EASE_OUT } from "@/lib/motion";

/**
 * Floating bottom-center button that appears after scrolling past the hero
 * and returns the visitor smoothly to the top hero section from anywhere on the page.
 */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: MOTION_EASE_OUT }}
          className="pointer-events-none fixed bottom-5 left-1/2 z-40 -translate-x-1/2"
        >
          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label="Back to top hero section"
            className="pointer-events-auto group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--pml-border)] bg-[var(--pml-bg)]/90 px-4 py-2 text-xs font-medium tracking-[0.12em] text-[var(--pml-text-primary)] uppercase shadow-lg backdrop-blur-md transition-colors duration-200 hover:border-[var(--pml-accent)] hover:text-[var(--pml-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pml-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pml-bg)]"
          >
            <ArrowUp
              size={14}
              aria-hidden="true"
              className="text-[var(--pml-accent)] transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
            />
            <span>Top</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
