"use client";

import { useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { ADVANTAGES_CONTENT, type AdvantageItem } from "@/data/homepage";
import {
  fadeUpVariants,
  MOTION_EASE_OUT,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Orthogonal CAD/blueprint conduit paths from the central operating core (180, 250)
 * out to each of the four asymmetric principle zones (01..04).
 */
const CONDUIT_PATHS = [
  { id: "01", d: "M 180 250 L 120 250 L 120 118 L 8 118", endX: 8, endY: 118 },
  { id: "02", d: "M 180 250 L 246 250 L 246 168 L 352 168", endX: 352, endY: 168 },
  { id: "03", d: "M 180 250 L 120 250 L 120 356 L 8 356", endX: 8, endY: 356 },
  { id: "04", d: "M 180 250 L 246 250 L 246 406 L 352 406", endX: 352, endY: 406 },
] as const;

/**
 * Interactive Engineering Blueprint section (Task 09).
 *
 * Desktop & Tablet (md+):
 * - Four asymmetric principle zones arranged around a central SVG architectural
 *   blueprint schematic that progressively reveals on scroll and highlights
 *   the active principle's conduit and core marker on selection/focus.
 *
 * Mobile (<md):
 * - Clean vertical technical sequence with tappable principle markers and full
 *   unobscured descriptions.
 */
export function AdvantagesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const [p01, p02, p03, p04] = ADVANTAGES_CONTENT.items;
  const activeItem = ADVANTAGES_CONTENT.items[activeIndex] ?? p01;

  const handleKeyNavigation = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const count = ADVANTAGES_CONTENT.items.length;
    let next = index;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      next = (index + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      next = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      event.preventDefault();
      next = 0;
    } else if (event.key === "End") {
      event.preventDefault();
      next = count - 1;
    } else {
      return;
    }

    setActiveIndex(next);
    const target = document.getElementById(`advantage-node-${next}`);
    target?.focus();
  };

  return (
    <section
      id="advantages"
      aria-labelledby="advantages-heading"
      className="relative overflow-hidden border-b border-[var(--pml-border)] bg-[var(--pml-bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        {/* Editorial Heading & Introduction */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-8 border-b border-[var(--pml-border)] pb-12 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-16"
        >
          <motion.div variants={fadeUpVariants} className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[var(--pml-accent)]"
              />
              <span className="text-[var(--pml-text-label)] font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
                {ADVANTAGES_CONTENT.eyebrow}
              </span>
            </div>

            <h2
              id="advantages-heading"
              className="max-w-[18ch] font-[family-name:var(--pml-font-display)] text-[clamp(2.1rem,1.45rem+2.2vw,3.65rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-[var(--pml-text-primary)]"
            >
              {ADVANTAGES_CONTENT.headingLead}{" "}
              <span className="text-[var(--pml-accent)]">
                {ADVANTAGES_CONTENT.headingAccent}
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUpVariants}
            className="lg:col-span-5 lg:border-l lg:border-[var(--pml-border)] lg:pl-8"
          >
            <p className="max-w-[46ch] text-base leading-[1.65] text-[var(--pml-text-secondary)] sm:text-lg">
              {ADVANTAGES_CONTENT.intro}
            </p>
          </motion.div>
        </motion.div>

        {/* ================================================================
            DESKTOP & TABLET (md+): ASYMMETRIC ENGINEERING BLUEPRINT
           ================================================================ */}
        <div
          aria-label="Paris Media Lab operating principles"
          className="hidden pt-14 md:grid md:grid-cols-12 md:items-stretch md:gap-4 lg:gap-8 lg:pt-20"
        >
          {/* Left Principle Column (01 & 03) */}
          <div className="flex flex-col justify-between gap-12 md:col-span-4 lg:gap-20">
            <BlueprintPrincipleNode
              item={p01}
              index={0}
              align="left"
              isActive={activeIndex === 0}
              onSelect={() => setActiveIndex(0)}
              onKeyDown={(e) => handleKeyNavigation(e, 0)}
            />
            <div className="md:mt-6 lg:mt-10">
              <BlueprintPrincipleNode
                item={p03}
                index={2}
                align="left"
                isActive={activeIndex === 2}
                onSelect={() => setActiveIndex(2)}
                onKeyDown={(e) => handleKeyNavigation(e, 2)}
              />
            </div>
          </div>

          {/* Central Architectural Blueprint Core */}
          <div className="relative flex flex-col items-center justify-center md:col-span-4">
            <div className="relative w-full max-w-[360px]">
              <svg
                viewBox="0 0 360 500"
                role="img"
                aria-label="Interactive blueprint connecting all four Paris Media Lab operating principles"
                className="h-auto w-full"
              >
                {/* Technical datum background grid */}
                <line x1="180" y1="20" x2="180" y2="480" stroke="#33332F" strokeWidth="0.75" strokeDasharray="3 5" />
                <line x1="20" y1="250" x2="340" y2="250" stroke="#33332F" strokeWidth="0.75" strokeDasharray="3 5" />
                <rect x="36" y="44" width="288" height="412" fill="none" stroke="#33332F" strokeWidth="0.75" />

                {/* Inactive base conduits */}
                {CONDUIT_PATHS.map((conduit, idx) => (
                  <motion.path
                    key={`base-${conduit.id}`}
                    d={conduit.d}
                    fill="none"
                    stroke="#33332F"
                    strokeWidth="1.25"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.08,
                      ease: MOTION_EASE_OUT,
                    }}
                  />
                ))}

                {/* Active highlighted lime conduit */}
                {CONDUIT_PATHS.map((conduit, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <motion.path
                      key={`active-${conduit.id}`}
                      d={conduit.d}
                      fill="none"
                      stroke="#C3E64B"
                      strokeWidth="2"
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        pathLength: isActive ? 1 : 0,
                      }}
                      transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.35,
                        ease: MOTION_EASE_OUT,
                      }}
                    />
                  );
                })}

                {/* Outer terminal markers */}
                {CONDUIT_PATHS.map((conduit, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <g key={`node-${conduit.id}`}>
                      <circle
                        cx={conduit.endX}
                        cy={conduit.endY}
                        r={isActive ? 5.5 : 3.5}
                        fill={isActive ? "#C3E64B" : "#1A1A18"}
                        stroke={isActive ? "#C3E64B" : "#A9A79F"}
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}

                {/* Central Operating Nucleus */}
                <motion.g
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.55, ease: MOTION_EASE_OUT }}
                  style={{ transformOrigin: "180px 250px" }}
                >
                  <circle
                    cx="180"
                    cy="250"
                    r="54"
                    fill="#131312"
                    stroke="#33332F"
                    strokeWidth="1.25"
                  />
                  <circle
                    cx="180"
                    cy="250"
                    r="42"
                    fill="none"
                    stroke="#C3E64B"
                    strokeOpacity="0.65"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="180"
                    y="244"
                    textAnchor="middle"
                    fill="#C3E64B"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="2"
                  >
                    {activeItem.number} / 04
                  </text>
                  <text
                    x="180"
                    y="264"
                    textAnchor="middle"
                    fill="#EFEEE9"
                    fontSize="10"
                    fontWeight="500"
                    letterSpacing="1.2"
                  >
                    BLUEPRINT
                  </text>
                </motion.g>
              </svg>

              {/* Subtle center active readout caption */}
              <div className="mt-2 text-center">
                <span className="text-[11px] font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
                  Active Principle:
                </span>{" "}
                <span className="font-[family-name:var(--pml-font-display)] text-sm font-medium text-[var(--pml-text-primary)]">
                  {activeItem.title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Principle Column (02 & 04 — asymmetric offset) */}
          <div className="flex flex-col justify-between gap-12 md:col-span-4 md:pt-10 lg:gap-20 lg:pt-14">
            <BlueprintPrincipleNode
              item={p02}
              index={1}
              align="right"
              isActive={activeIndex === 1}
              onSelect={() => setActiveIndex(1)}
              onKeyDown={(e) => handleKeyNavigation(e, 1)}
            />
            <div className="md:mt-6 lg:mt-10">
              <BlueprintPrincipleNode
                item={p04}
                index={3}
                align="right"
                isActive={activeIndex === 3}
                onSelect={() => setActiveIndex(3)}
                onKeyDown={(e) => handleKeyNavigation(e, 3)}
              />
            </div>
          </div>
        </div>

        {/* ================================================================
            MOBILE (<md): CLEAN INTERACTIVE VERTICAL SEQUENCE
           ================================================================ */}
        <div className="relative pt-10 pl-8 md:hidden">
          <div
            aria-hidden="true"
            className="absolute top-12 bottom-6 left-3 w-px bg-[var(--pml-border)]"
          />

          <div className="space-y-6">
            {ADVANTAGES_CONTENT.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={item.id}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-6 -left-[25px] h-3 w-3 rounded-full border transition-colors duration-200",
                      isActive
                        ? "border-[var(--pml-accent)] bg-[var(--pml-accent)]"
                        : "border-[var(--pml-border)] bg-[var(--pml-bg)]",
                    )}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className={cn(
                      "w-full rounded-[var(--pml-radius-sm)] border p-5 text-left transition-colors duration-200",
                      isActive
                        ? "border-[var(--pml-accent)]/65 bg-[var(--pml-surface)]"
                        : "border-[var(--pml-border)] bg-[var(--pml-bg)]/55",
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-[family-name:var(--pml-font-display)] text-lg font-semibold text-[var(--pml-text-primary)]">
                        {item.title}
                      </h3>
                      <span
                        className={cn(
                          "font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] tabular-nums",
                          isActive
                            ? "text-[var(--pml-accent)]"
                            : "text-[var(--pml-text-secondary)]",
                        )}
                      >
                        {item.number}
                      </span>
                    </div>

                    <p
                      className={cn(
                        "mt-3 text-[15px] leading-[1.6]",
                        isActive
                          ? "text-[var(--pml-text-primary)]/90"
                          : "text-[var(--pml-text-secondary)]",
                      )}
                    >
                      {item.description}
                    </p>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

interface BlueprintPrincipleNodeProps {
  item: AdvantageItem;
  index: number;
  align: "left" | "right";
  isActive: boolean;
  onSelect: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
}

/**
 * Individual principle zone with distinctive structural signature per item (01..04).
 */
function BlueprintPrincipleNode({
  item,
  index,
  align,
  isActive,
  onSelect,
  onKeyDown,
}: BlueprintPrincipleNodeProps) {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={{ delay: index * 0.08 }}
    >
      <button
        id={`advantage-node-${index}`}
        type="button"
        aria-pressed={isActive}
        onClick={onSelect}
        onMouseEnter={onSelect}
        onFocus={onSelect}
        onKeyDown={onKeyDown}
        className={cn(
          "group relative w-full cursor-pointer rounded-[var(--pml-radius-sm)] border p-5 text-left transition-all duration-200 lg:p-6",
          isActive
            ? "border-[var(--pml-accent)]/70 bg-[var(--pml-surface)]"
            : "border-[var(--pml-border)] bg-[var(--pml-bg)]/50 hover:border-[var(--pml-text-secondary)]/50 hover:bg-[var(--pml-surface)]/45",
        )}
      >
        {/* Unique structural header bar per principle */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <span
            className={cn(
              "font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.14em] tabular-nums transition-colors duration-200",
              isActive
                ? "text-[var(--pml-accent)]"
                : "text-[var(--pml-text-secondary)] group-hover:text-[var(--pml-text-primary)]",
            )}
          >
            {item.number}
          </span>

          {/* Distinct structural detail per item so zones are not identical */}
          {index === 0 && (
            <span
              aria-hidden="true"
              className="flex items-center gap-1"
            >
              <span className={cn("h-2 w-px", isActive ? "bg-[var(--pml-accent)]" : "bg-[var(--pml-border)]")} />
              <span className={cn("h-3 w-px", isActive ? "bg-[var(--pml-accent)]" : "bg-[var(--pml-border)]")} />
              <span className={cn("h-2 w-px", isActive ? "bg-[var(--pml-accent)]" : "bg-[var(--pml-border)]")} />
            </span>
          )}
          {index === 1 && (
            <span
              aria-hidden="true"
              className={cn(
                "h-px w-12 transition-colors duration-200",
                isActive ? "bg-[var(--pml-accent)]" : "bg-[var(--pml-border)]",
              )}
            />
          )}
          {index === 2 && (
            <span
              aria-hidden="true"
              className={cn(
                "h-px w-10 border-t border-dashed transition-colors duration-200",
                isActive ? "border-[var(--pml-accent)]" : "border-[var(--pml-text-secondary)]/50",
              )}
            />
          )}
          {index === 3 && (
            <span aria-hidden="true" className="flex items-end gap-1">
              <span className={cn("h-1.5 w-1.5", isActive ? "bg-[var(--pml-accent)]/60" : "bg-[var(--pml-border)]")} />
              <span className={cn("h-2.5 w-1.5", isActive ? "bg-[var(--pml-accent)]/80" : "bg-[var(--pml-border)]")} />
              <span className={cn("h-3.5 w-1.5", isActive ? "bg-[var(--pml-accent)]" : "bg-[var(--pml-border)]")} />
            </span>
          )}
        </div>

        <h3 className="font-[family-name:var(--pml-font-display)] text-[clamp(1.25rem,1.05rem+0.55vw,1.6rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--pml-text-primary)]">
          {item.title}
        </h3>

        <p
          className={cn(
            "mt-3 text-sm leading-[1.65] transition-colors duration-200 lg:text-[15px]",
            isActive
              ? "text-[var(--pml-text-primary)]/90"
              : "text-[var(--pml-text-secondary)]",
          )}
        >
          {item.description}
        </p>

        {/* Connection anchor indicator toward central blueprint */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-1/2 hidden h-2 w-2 -translate-y-1/2 rounded-full transition-colors duration-200 md:block",
            align === "left" ? "-right-1" : "-left-1",
            isActive ? "bg-[var(--pml-accent)]" : "bg-[var(--pml-border)]",
          )}
        />
      </button>
    </motion.div>
  );
}
