"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { PHILOSOPHY_CONTENT, type PhilosophyItem } from "@/data/homepage";
import {
  fadeUpVariants,
  MOTION_EASE_OUT,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

interface StoryStep extends PhilosophyItem {
  group: "philosophy" | "capability";
}

const ALL_STEPS: readonly StoryStep[] = [
  ...PHILOSOPHY_CONTENT.principles.map((item) => ({
    ...item,
    group: "philosophy" as const,
  })),
  ...PHILOSOPHY_CONTENT.capabilities.map((item) => ({
    ...item,
    group: "capability" as const,
  })),
];

/**
 * Refined photographic scroll storytelling for Philosophy & Approach.
 *
 * Hierarchy:
 * - Opening: OUR ESSENCE / Where Intention Meets Innovation +
 *   SOLUTION EXPERTISE / Solution That Scale. Strategies That Stick
 * - Group 1 (01-03): Philosophy principles in sequential order.
 * - Distinct chapter transition: OUR CAPABILITIES (04-06).
 * - Group 2 (04-06): Capabilities in sequential order.
 *
 * Desktop (lg+):
 * - Left sticky visual stage vertically centered in the viewport
 *   (lg:h-[calc(100svh-7rem)] flex items-center) so the photograph stays
 *   aligned with the vertical center of the active text item.
 * - IntersectionObserver centered at 50% viewport height activates one item at a time.
 *
 * Mobile & Tablet (<lg):
 * - Natural vertical sequence: Photograph -> Number & Group -> Title -> Description.
 */
export function PhilosophySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const elements = stepRefs.current.filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length === 0) return;

        const viewportMid = window.innerHeight * 0.5;
        let closestEntry = visibleEntries[0];
        let minDistance = Infinity;

        for (const entry of visibleEntries) {
          const rect = entry.boundingClientRect;
          const entryMid = rect.top + rect.height * 0.5;
          const dist = Math.abs(entryMid - viewportMid);
          if (dist < minDistance) {
            minDistance = dist;
            closestEntry = entry;
          }
        }

        const idxAttr = closestEntry.target.getAttribute("data-step-index");
        if (idxAttr !== null) {
          const parsed = Number.parseInt(idxAttr, 10);
          if (!Number.isNaN(parsed)) {
            setActiveIndex(parsed);
          }
        }
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: [0, 0.15, 0.35],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeStep = ALL_STEPS[activeIndex] ?? ALL_STEPS[0];
  const philosophySteps = ALL_STEPS.slice(0, 3);
  const capabilitySteps = ALL_STEPS.slice(3);

  return (
    <section
      id="about"
      aria-labelledby="philosophy-heading"
      className="relative border-b border-[var(--pml-border)] bg-[var(--pml-bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle tonal background transition into lower section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[var(--pml-bg)]/50"
      />

      <Container className="relative z-10">
        {/* ================================================================
            OPENING EDITORIAL HEADER (Single occurrence, never repeated)
           ================================================================ */}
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
                {PHILOSOPHY_CONTENT.essenceEyebrow}
              </span>
            </div>

            <h2
              id="philosophy-heading"
              className="max-w-[17ch] font-[family-name:var(--pml-font-display)] text-[clamp(2.1rem,1.45rem+2.2vw,3.65rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-[var(--pml-text-primary)]"
            >
              {PHILOSOPHY_CONTENT.mainHeadingLead}{" "}
              <span className="text-[var(--pml-accent)]">
                {PHILOSOPHY_CONTENT.mainHeadingAccent}
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUpVariants}
            className="lg:col-span-5 lg:border-l lg:border-[var(--pml-border)] lg:pl-8"
          >
            <p className="mb-2.5 text-[var(--pml-text-label)] font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
              {PHILOSOPHY_CONTENT.expertiseEyebrow}
            </p>
            <p className="font-[family-name:var(--pml-font-display)] text-[clamp(1.375rem,1.15rem+0.7vw,1.875rem)] font-medium leading-[1.22] tracking-[-0.015em] text-[var(--pml-text-primary)]">
              {PHILOSOPHY_CONTENT.supportingHeadingLead}{" "}
              <span className="text-[var(--pml-text-secondary)]">
                {PHILOSOPHY_CONTENT.supportingHeadingAccent}
              </span>
            </p>
          </motion.div>
        </motion.div>

        {/* ================================================================
            MOBILE & TABLET (<lg): STACKED SEQUENCE (01-03 then 04-06)
           ================================================================ */}
        <div className="pt-12 lg:hidden">
          <div className="mb-8 flex items-center gap-3">
            <span className="font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] text-[var(--pml-accent)] uppercase">
              Our Philosophy
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--pml-border)]" />
            <span className="font-[family-name:var(--pml-font-display)] text-xs tracking-[0.1em] text-[var(--pml-text-secondary)] tabular-nums">
              01 — 03
            </span>
          </div>

          <div className="space-y-12 sm:space-y-14">
            {philosophySteps.map((step) => (
              <MobileStoryItem key={step.number} step={step} />
            ))}
          </div>

          {/* Distinct Group Divider into Capabilities */}
          <div className="mt-16 mb-8 flex items-center gap-3 border-t border-[var(--pml-border)] pt-10">
            <span className="font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] text-[var(--pml-accent)] uppercase">
              Our Capabilities
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--pml-border)]" />
            <span className="font-[family-name:var(--pml-font-display)] text-xs tracking-[0.1em] text-[var(--pml-text-secondary)] tabular-nums">
              04 — 06
            </span>
          </div>

          <div className="space-y-12 sm:space-y-14">
            {capabilitySteps.map((step) => (
              <MobileStoryItem key={step.number} step={step} />
            ))}
          </div>
        </div>

        {/* ================================================================
            DESKTOP (lg+): VERTICALLY CENTERED STICKY STAGE + SYNCED STEPS
           ================================================================ */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
          {/* Left Sticky Photographic Stage — vertically centered in viewport */}
          <div className="lg:sticky lg:top-24 lg:col-span-7 lg:flex lg:h-[calc(100svh-7rem)] lg:items-center">
            <div className="relative w-full">
              {/* Restrained ambient lime-graphite glow behind stage */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 50%, rgba(195, 230, 75, 0.055) 0%, rgba(19, 19, 18, 0) 70%)",
                }}
              />

              {/* Stable 16:10 photographic frame — crossfades only when activeIndex changes */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--pml-radius-sm)] bg-[var(--pml-bg)]">
                {ALL_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <motion.div
                      key={step.number}
                      initial={false}
                      animate={
                        prefersReducedMotion
                          ? { opacity: isActive ? 1 : 0, scale: 1 }
                          : {
                              opacity: isActive ? 1 : 0,
                              scale: isActive ? 1 : 1.035,
                            }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.15 : 0.45,
                        ease: MOTION_EASE_OUT,
                      }}
                      style={{ zIndex: isActive ? 2 : 1 }}
                      aria-hidden={!isActive}
                      className="absolute inset-0"
                    >
                      <Image
                        src={step.imageSrc}
                        alt={step.imageAlt}
                        fill
                        sizes="(min-width: 1280px) 720px, 56vw"
                        priority={idx === 0}
                        style={{ objectPosition: step.objectPosition }}
                        className="object-cover brightness-[0.96] contrast-[1.03]"
                      />
                    </motion.div>
                  );
                })}

                {/* Restrained bottom legibility gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#131312]/90 via-[#131312]/40 to-transparent"
                />

                {/* Synchronized active item indicator & progress bar */}
                <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-6 px-6 pb-5">
                  <div>
                    <span className="block text-[11px] font-medium tracking-[0.14em] text-[var(--pml-accent)] uppercase">
                      {activeStep.group === "philosophy"
                        ? "Our Philosophy"
                        : "Our Capabilities"}
                    </span>
                    <p className="mt-1 font-[family-name:var(--pml-font-display)] text-lg font-medium text-[var(--pml-text-primary)]">
                      {activeStep.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="flex items-center gap-1.5"
                    >
                      {ALL_STEPS.map((s, idx) => (
                        <span
                          key={s.number}
                          className={cn(
                            "h-[2px] transition-all duration-300",
                            idx === activeIndex
                              ? "w-6 bg-[var(--pml-accent)]"
                              : "w-2 bg-[var(--pml-text-secondary)]/45",
                          )}
                        />
                      ))}
                    </div>
                    <span className="font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.1em] text-[var(--pml-text-primary)] tabular-nums">
                      {activeStep.number} / 06
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Narrative Sequence (5 of 12 cols) */}
          <div className="lg:col-span-5 lg:pt-[8vh] lg:pb-[14vh]">
            {/* GROUP 1 — OUR PHILOSOPHY (01-03) */}
            <div className="mb-6 flex items-center gap-3 pl-6">
              <span className="text-[11px] font-medium tracking-[0.14em] text-[var(--pml-accent)] uppercase">
                Our Philosophy
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[var(--pml-border)]" />
              <span className="font-[family-name:var(--pml-font-display)] text-xs tracking-[0.1em] text-[var(--pml-text-secondary)] tabular-nums">
                01 — 03
              </span>
            </div>

            <div className="space-y-10">
              {philosophySteps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={step.number}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    data-step-index={idx}
                    className={cn(
                      "group relative flex min-h-[120vh] snap-center snap-always flex-col justify-center border-l-2 py-12 pl-6 transition-all duration-300",
                      isActive
                        ? "border-[var(--pml-accent)] opacity-100"
                        : "border-[var(--pml-border)] opacity-45 hover:opacity-80",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="w-full cursor-pointer text-left"
                    >
                      <div className="mb-3 flex items-baseline gap-3">
                        <span
                          className={cn(
                            "font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] tabular-nums transition-colors duration-200",
                            isActive
                              ? "text-[var(--pml-accent)]"
                              : "text-[var(--pml-text-secondary)]",
                          )}
                        >
                          {step.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px w-4 bg-[var(--pml-border)]"
                        />
                        <span className="text-[11px] font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
                          Philosophy
                        </span>
                      </div>

                      <h3 className="font-[family-name:var(--pml-font-display)] text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-[var(--pml-text-primary)]">
                        {step.title}
                      </h3>

                      <p
                        className={cn(
                          "mt-3 max-w-[42ch] text-base leading-[1.65] transition-colors duration-300",
                          isActive
                            ? "text-[var(--pml-text-primary)]/90"
                            : "text-[var(--pml-text-secondary)]",
                        )}
                      >
                        {step.description}
                      </p>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Clean Chapter Transition into Capabilities */}
            <div className="my-10 flex items-center gap-3 border-t border-b border-[var(--pml-border)] bg-[var(--pml-bg)]/60 px-6 py-5">
              <span className="text-[11px] font-medium tracking-[0.14em] text-[var(--pml-accent)] uppercase">
                Our Capabilities
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[var(--pml-border)]" />
              <span className="font-[family-name:var(--pml-font-display)] text-xs tracking-[0.1em] text-[var(--pml-text-secondary)] tabular-nums">
                04 — 06
              </span>
            </div>

            {/* GROUP 2 — OUR CAPABILITIES (04-06) */}
            <div className="space-y-10">
              {capabilitySteps.map((step, offset) => {
                const idx = offset + 3;
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={step.number}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    data-step-index={idx}
                    className={cn(
                      "group relative flex min-h-[120vh] snap-center snap-always flex-col justify-center border-l-2 px-6 py-12 transition-all duration-300",
                      isActive
                        ? "border-[var(--pml-accent)] bg-[var(--pml-surface)]/55 opacity-100"
                        : "border-[var(--pml-border)] bg-transparent opacity-45 hover:bg-[var(--pml-surface)]/25 hover:opacity-80",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="w-full cursor-pointer text-left"
                    >
                      <div className="mb-3 flex items-baseline gap-3">
                        <span
                          className={cn(
                            "font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] tabular-nums transition-colors duration-200",
                            isActive
                              ? "text-[var(--pml-accent)]"
                              : "text-[var(--pml-text-secondary)]",
                          )}
                        >
                          {step.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px w-4 bg-[var(--pml-border)]"
                        />
                        <span className="text-[11px] font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
                          Capability
                        </span>
                      </div>

                      <h4 className="font-[family-name:var(--pml-font-display)] text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-[var(--pml-text-primary)]">
                        {step.title}
                      </h4>

                      <p
                        className={cn(
                          "mt-3 max-w-[42ch] text-base leading-[1.65] transition-colors duration-300",
                          isActive
                            ? "text-[var(--pml-text-primary)]/90"
                            : "text-[var(--pml-text-secondary)]",
                        )}
                      >
                        {step.description}
                      </p>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Stacked mobile/tablet unit: Photograph -> Number & Group -> Title -> Description.
 */
function MobileStoryItem({ step }: { step: StoryStep }) {
  return (
    <motion.article
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={cn(
        "space-y-4",
        step.group === "capability" &&
          "border-l-2 border-[var(--pml-border)] pl-4 sm:pl-5",
      )}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--pml-radius-sm)] bg-[var(--pml-bg)]">
        <Image
          src={step.imageSrc}
          alt={step.imageAlt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          style={{ objectPosition: step.objectPosition }}
          className="object-cover brightness-[0.96] contrast-[1.03]"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline gap-3">
          <span className="font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] text-[var(--pml-accent)] tabular-nums">
            {step.number}
          </span>
          <span className="text-[11px] font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
            {step.group === "philosophy" ? "Philosophy" : "Capability"}
          </span>
        </div>

        <h3 className="font-[family-name:var(--pml-font-display)] text-[clamp(1.375rem,1.15rem+0.75vw,1.75rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--pml-text-primary)]">
          {step.title}
        </h3>

        <p className="max-w-[52ch] text-[15px] leading-[1.65] text-[var(--pml-text-secondary)] sm:text-base">
          {step.description}
        </p>
      </div>
    </motion.article>
  );
}
