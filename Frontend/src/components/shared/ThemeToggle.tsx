"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/shared/ThemeProvider";
import { cn } from "@/lib/cn";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Minimal editorial light/dark mode toggle button.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={isLight}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)] text-[var(--pml-text-primary)] transition-colors duration-200 hover:border-[var(--pml-accent)] hover:text-[var(--pml-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pml-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pml-bg)]",
        className,
      )}
    >
      {isLight ? (
        <Moon size={17} aria-hidden="true" />
      ) : (
        <Sun size={17} aria-hidden="true" />
      )}
    </button>
  );
}
