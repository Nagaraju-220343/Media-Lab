import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

/**
 * Centered layout container constrained to the design system max-width (~1280px)
 * with consistent responsive horizontal gutters.
 */
export function Container({
  children,
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[var(--pml-container-max)] px-4 md:px-8 lg:px-12",
        className,
      )}
    >
      {children}
    </Component>
  );
}
