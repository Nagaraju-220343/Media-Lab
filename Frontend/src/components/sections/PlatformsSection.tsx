"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import {
  ErpWorkspacePreview,
  HostingInfrastructurePreview,
  LmsWorkspacePreview,
} from "@/components/sections/PlatformPreviews";
import { PLATFORMS_CONTENT } from "@/data/homepage";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Integrated Platforms showcase section (Task 06).
 *
 * Presents ERP Solutions, LMS Platform, and Hosting Services as three
 * visually distinct product chapters with varied compositions, subtle
 * background-tone shifts, and IntersectionObserver-backed active state.
 */
export function PlatformsSection() {
  const [activeChapter, setActiveChapter] = useState(0);
  const chapterRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const elements = chapterRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;

        const mid = window.innerHeight * 0.5;
        let closest = visible[0];
        let bestDist = Infinity;

        for (const entry of visible) {
          const r = entry.boundingClientRect;
          const dist = Math.abs(r.top + r.height * 0.5 - mid);
          if (dist < bestDist) {
            bestDist = dist;
            closest = entry;
          }
        }

        const idxAttr = closest.target.getAttribute("data-platform-index");
        if (idxAttr !== null) {
          const parsed = Number.parseInt(idxAttr, 10);
          if (!Number.isNaN(parsed)) {
            setActiveChapter(parsed);
          }
        }
      },
      {
        rootMargin: "-30% 0px -30% 0px",
        threshold: [0, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const [erp, lms, hosting] = PLATFORMS_CONTENT.items;

  return (
    <section
      id="products"
      aria-labelledby="platforms-heading"
      className="relative border-b border-[var(--pml-border)] bg-[var(--pml-bg)]"
    >
      {/* ================================================================
          SECTION OPENING CHAPTER HEADER
         ================================================================ */}
      <div className="border-b border-[var(--pml-border)] py-20 sm:py-24 lg:py-28">
        <Container>
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12"
          >
            <motion.div variants={fadeUpVariants} className="lg:col-span-7">
              <div className="mb-5 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--pml-accent)]"
                />
                <span className="text-[var(--pml-text-label)] font-medium tracking-[0.1em] text-[var(--pml-text-secondary)] uppercase">
                  {PLATFORMS_CONTENT.eyebrow}
                </span>
              </div>

              <h2
                id="platforms-heading"
                className="max-w-[18ch] font-[family-name:var(--pml-font-display)] text-[clamp(2.1rem,1.45rem+2.2vw,3.65rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-[var(--pml-text-primary)]"
              >
                {PLATFORMS_CONTENT.headingLead}{" "}
                <span className="text-[var(--pml-accent)]">
                  {PLATFORMS_CONTENT.headingAccent}
                </span>
              </h2>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="space-y-6 lg:col-span-5 lg:border-l lg:border-[var(--pml-border)] lg:pl-8"
            >
              <p className="max-w-[46ch] text-[15px] leading-[1.65] text-[var(--pml-text-secondary)] sm:text-base">
                {PLATFORMS_CONTENT.intro}
              </p>

              {/* Calm Chapter Index */}
              <div className="flex flex-wrap items-center gap-4 border-t border-[var(--pml-border)] pt-4">
                {PLATFORMS_CONTENT.items.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#platform-${item.id}`}
                    className={cn(
                      "inline-flex items-baseline gap-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors duration-200",
                      activeChapter === idx
                        ? "text-[var(--pml-accent)]"
                        : "text-[var(--pml-text-secondary)] hover:text-[var(--pml-text-primary)]",
                    )}
                  >
                    <span className="font-[family-name:var(--pml-font-display)] tabular-nums">
                      {item.number}
                    </span>
                    <span>{item.title}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </div>

      {/* ================================================================
          CHAPTER 01 — ERP SOLUTIONS (Text Left, Workspace Preview Right)
         ================================================================ */}
      <div
        id={`platform-${erp.id}`}
        ref={(el) => {
          chapterRefs.current[0] = el;
        }}
        data-platform-index={0}
        className={cn(
          "scroll-mt-20 border-b border-[var(--pml-border)] bg-[var(--pml-bg)] py-16 transition-opacity duration-300 sm:py-20 lg:py-24",
          activeChapter === 0 ? "opacity-100" : "opacity-85",
        )}
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="lg:col-span-4"
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={cn(
                    "font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] tabular-nums transition-colors duration-200",
                    activeChapter === 0
                      ? "text-[var(--pml-accent)]"
                      : "text-[var(--pml-text-secondary)]",
                  )}
                >
                  {erp.number}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px transition-all duration-300",
                    activeChapter === 0
                      ? "w-10 bg-[var(--pml-accent)]"
                      : "w-6 bg-[var(--pml-border)]",
                  )}
                />
              </div>

              <h3 className="font-[family-name:var(--pml-font-display)] text-[clamp(1.75rem,1.3rem+1.3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--pml-text-primary)]">
                {erp.title}
              </h3>

              <p className="mt-4 max-w-[42ch] text-base leading-[1.65] text-[var(--pml-text-secondary)]">
                {erp.description}
              </p>
            </motion.div>

            <div className="lg:col-span-8">
              <ErpWorkspacePreview />
            </div>
          </div>
        </Container>
      </div>

      {/* ================================================================
          CHAPTER 02 — LMS PLATFORM (Reversed: Preview Left, Text Right)
         ================================================================ */}
      <div
        id={`platform-${lms.id}`}
        ref={(el) => {
          chapterRefs.current[1] = el;
        }}
        data-platform-index={1}
        className={cn(
          "scroll-mt-20 border-b border-[var(--pml-border)] bg-[var(--pml-bg-secondary)] py-16 transition-opacity duration-300 sm:py-20 lg:py-24",
          activeChapter === 1 ? "opacity-100" : "opacity-85",
        )}
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Text first on mobile, right column on desktop */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="order-1 lg:order-2 lg:col-span-4"
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={cn(
                    "font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] tabular-nums transition-colors duration-200",
                    activeChapter === 1
                      ? "text-[var(--pml-accent)]"
                      : "text-[var(--pml-text-secondary)]",
                  )}
                >
                  {lms.number}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px transition-all duration-300",
                    activeChapter === 1
                      ? "w-10 bg-[var(--pml-accent)]"
                      : "w-6 bg-[var(--pml-border)]",
                  )}
                />
              </div>

              <h3 className="font-[family-name:var(--pml-font-display)] text-[clamp(1.75rem,1.3rem+1.3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--pml-text-primary)]">
                {lms.title}
              </h3>

              <p className="mt-4 max-w-[42ch] text-base leading-[1.65] text-[var(--pml-text-secondary)]">
                {lms.description}
              </p>
            </motion.div>

            <div className="order-2 lg:order-1 lg:col-span-8">
              <LmsWorkspacePreview />
            </div>
          </div>
        </Container>
      </div>

      {/* ================================================================
          CHAPTER 03 — HOSTING SERVICES (Wide Infrastructure Showcase)
         ================================================================ */}
      <div
        id={`platform-${hosting.id}`}
        ref={(el) => {
          chapterRefs.current[2] = el;
        }}
        data-platform-index={2}
        className={cn(
          "scroll-mt-20 bg-[var(--pml-bg)] py-16 transition-opacity duration-300 sm:py-20 lg:py-24",
          activeChapter === 2 ? "opacity-100" : "opacity-85",
        )}
      >
        <Container>
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mb-10 grid grid-cols-1 gap-6 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-12"
          >
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={cn(
                    "font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] tabular-nums transition-colors duration-200",
                    activeChapter === 2
                      ? "text-[var(--pml-accent)]"
                      : "text-[var(--pml-text-secondary)]",
                  )}
                >
                  {hosting.number}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px transition-all duration-300",
                    activeChapter === 2
                      ? "w-10 bg-[var(--pml-accent)]"
                      : "w-6 bg-[var(--pml-border)]",
                  )}
                />
              </div>

              <h3 className="font-[family-name:var(--pml-font-display)] text-[clamp(1.75rem,1.3rem+1.3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--pml-text-primary)]">
                {hosting.title}
              </h3>
            </div>

            <div className="lg:col-span-7">
              <p className="max-w-[58ch] text-base leading-[1.65] text-[var(--pml-text-secondary)]">
                {hosting.description}
              </p>
            </div>
          </motion.div>

          <HostingInfrastructurePreview />
        </Container>
      </div>
    </section>
  );
}
