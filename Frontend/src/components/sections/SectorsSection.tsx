"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Container } from "@/components/shared/Container";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { SECTORS_CONTENT, type SectorItem } from "@/data/homepage";
import {
  fadeUpVariants,
  MOTION_EASE_OUT,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Cinematic Industry Scroll Experience — Sectors We Elevate (Task 10 Redesign).
 *
 * Desktop & Tablet (md+):
 * - Dedicated editorial opening sequence with controlled line reveal.
 * - Pinned 100svh storytelling stage over a 510vh scroll track (~85vh per chapter)
 *   featuring six distinct art-directed compositions, subtle scroll-linked image
 *   parallax, clipped title reveals, and a continuous lime progression bar.
 *
 * Mobile (<md):
 * - Natural vertically stacked editorial chapters with restrained reveals.
 */
export function SectorsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const parallaxY = useTransform(smoothProgress, [0, 1], [-18, 18]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(5, Math.max(0, Math.floor(latest * 6)));
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const activeSector =
    SECTORS_CONTENT.items[activeIndex] ?? SECTORS_CONTENT.items[0];

  return (
    <section
      id="sectors"
      aria-labelledby="sectors-heading"
      className="relative overflow-x-clip border-b border-[var(--pml-border)] bg-[var(--pml-bg)]"
    >
      {/* ================================================================
          OPENING EDITORIAL INTRODUCTION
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
            <div className="lg:col-span-8">
              <motion.div
                variants={fadeUpVariants}
                className="mb-6 flex items-center gap-3"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--pml-accent)]"
                />
                <span className="font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.14em] text-[var(--pml-accent)] uppercase">
                  INDUSTRY EXPERTISE / 01—06
                </span>
              </motion.div>

              <h2
                id="sectors-heading"
                className="overflow-hidden font-[family-name:var(--pml-font-display)] text-[clamp(2.65rem,1.7rem+3.4vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[var(--pml-text-primary)] uppercase"
              >
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { y: "100%", opacity: 0 }
                  }
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.65, ease: MOTION_EASE_OUT }}
                  className="block"
                >
                  {SECTORS_CONTENT.headingLead}{" "}
                  <span className="text-[var(--pml-accent)]">
                    {SECTORS_CONTENT.headingAccent}
                  </span>
                </motion.span>
              </h2>
            </div>

            <motion.div
              variants={fadeUpVariants}
              className="lg:col-span-4 lg:border-l lg:border-[var(--pml-border)] lg:pl-8"
            >
              <p className="max-w-[38ch] text-base leading-[1.65] text-[var(--pml-text-secondary)] sm:text-lg">
                {SECTORS_CONTENT.subtitle}
              </p>
            </motion.div>
          </motion.div>
        </Container>
      </div>

      {/* ================================================================
          DESKTOP & TABLET (md+): PINNED 6-CHAPTER SCROLL EXPERIENCE
         ================================================================ */}
      <div
        ref={trackRef}
        className="relative hidden h-[510vh] md:block"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[var(--pml-bg)]">
          {/* Thin Lime Progression Indicator below Header */}
          <div className="absolute inset-x-0 top-[72px] z-30 border-b border-[var(--pml-border)] bg-[var(--pml-bg)]/80 backdrop-blur-sm">
            <div className="relative h-[2px] w-full bg-[var(--pml-border)]">
              {prefersReducedMotion ? (
                <div
                  className="h-full bg-[var(--pml-accent)]"
                  style={{ width: `${((activeIndex + 1) / 6) * 100}%` }}
                />
              ) : (
                <motion.div
                  style={{
                    scaleX: smoothProgress,
                    transformOrigin: "left",
                  }}
                  className="h-full w-full bg-[var(--pml-accent)]"
                />
              )}
            </div>

            <Container className="flex h-10 items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <span className="font-[family-name:var(--pml-font-display)] font-medium tracking-[0.12em] text-[var(--pml-accent)] tabular-nums">
                  {activeSector.number} / 06
                </span>
                <span className="text-[var(--pml-text-secondary)]">
                  {activeSector.title}
                </span>
              </div>

              {/* Chapter jump markers (accessible keyboard fallback) */}
              <div className="flex items-center gap-2">
                {SECTORS_CONTENT.items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Jump to chapter ${item.number}: ${item.title}`}
                    onClick={() => {
                      if (!trackRef.current) return;
                      const rect = trackRef.current.getBoundingClientRect();
                      const trackTop = window.scrollY + rect.top;
                      const scrollable =
                        trackRef.current.offsetHeight - window.innerHeight;
                      const targetY = trackTop + (scrollable * idx) / 5.5;
                      window.scrollTo({
                        top: targetY,
                        behavior: prefersReducedMotion ? "auto" : "smooth",
                      });
                    }}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      idx === activeIndex
                        ? "w-6 bg-[var(--pml-accent)]"
                        : "w-2 bg-[var(--pml-border)] hover:bg-[var(--pml-text-secondary)]",
                    )}
                  />
                ))}
              </div>
            </Container>
          </div>

          {/* Active Chapter Cinematic Composition */}
          <AnimatePresence mode="wait">
            <CinematicChapterScene
              key={activeSector.id}
              sector={activeSector}
              index={activeIndex}
              parallaxY={parallaxY}
              reduced={Boolean(prefersReducedMotion)}
            />
          </AnimatePresence>

          {/* Preload adjacent chapter images invisibly to prevent transition flicker */}
          <div aria-hidden="true" className="sr-only">
            {SECTORS_CONTENT.items.map((item, idx) => {
              if (Math.abs(idx - activeIndex) > 1) return null;
              return (
                <Image
                  key={`preload-${item.id}`}
                  src={item.imageSrc}
                  alt=""
                  width={1200}
                  height={800}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* ================================================================
          MOBILE (<md): NATURAL VERTICAL EDITORIAL CHAPTER SEQUENCE
         ================================================================ */}
      <div className="py-14 md:hidden">
        <Container className="space-y-14">
          {SECTORS_CONTENT.items.map((sector, idx) => (
            <motion.article
              key={sector.id}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="space-y-4 border-b border-[var(--pml-border)] pb-10 last:border-b-0 last:pb-0"
            >
              <ImageReveal className="rounded-[var(--pml-radius-sm)] bg-[var(--pml-bg-secondary)]">
                <div
                  className={cn(
                    "relative w-full",
                    idx === 5 ? "aspect-square" : "aspect-[4/5]",
                  )}
                >
                  <Image
                    src={sector.imageSrc}
                    alt={sector.imageAlt}
                    fill
                    sizes="100vw"
                    style={{ objectPosition: sector.objectPosition }}
                    className="object-cover brightness-[0.95] contrast-[1.03]"
                  />
                </div>
              </ImageReveal>

              <div className="space-y-2 pt-1">
                <span className="block font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.14em] text-[var(--pml-accent)] tabular-nums">
                  {sector.number}
                </span>
                <h3 className="font-[family-name:var(--pml-font-display)] text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--pml-text-primary)]">
                  {sector.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[var(--pml-text-secondary)]">
                  {sector.description}
                </p>
              </div>
            </motion.article>
          ))}
        </Container>
      </div>
    </section>
  );
}

interface CinematicChapterSceneProps {
  sector: SectorItem;
  index: number;
  parallaxY: MotionValue<number>;
  reduced: boolean;
}

/**
 * Six distinct art-directed compositions inside the pinned 100svh stage.
 */
function CinematicChapterScene({
  sector,
  index,
  parallaxY,
  reduced,
}: CinematicChapterSceneProps) {
  const imageMotionProps = reduced
    ? { initial: false as const, animate: { opacity: 1 } }
    : {
        initial: {
          opacity: 0,
          clipPath: "inset(4% 0% 4% 0%)",
          scale: 1.04,
        },
        animate: {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
        },
        exit: { opacity: 0 },
        transition: { duration: 0.55, ease: MOTION_EASE_OUT },
      };

  const renderChapterCopy = (alignRight = false) => (
    <div className={cn("space-y-4", alignRight && "text-right")}>
      <motion.span
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: MOTION_EASE_OUT }}
        className="block font-[family-name:var(--pml-font-display)] text-[clamp(2.5rem,1.8rem+2vw,4rem)] font-bold leading-none tracking-[-0.03em] text-[var(--pml-accent)] tabular-nums"
      >
        {sector.number}
      </motion.span>

      <div className="overflow-hidden">
        <motion.h3
          initial={reduced ? false : { y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.06, ease: MOTION_EASE_OUT }}
          className="font-[family-name:var(--pml-font-display)] text-[clamp(2rem,1.4rem+2.2vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--pml-text-primary)]"
        >
          {sector.title}
        </motion.h3>
      </div>

      <motion.p
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.14, ease: MOTION_EASE_OUT }}
        className={cn(
          "max-w-[40ch] text-base leading-[1.65] text-[var(--pml-contrast-bg)] sm:text-lg",
          alignRight && "ml-auto",
        )}
      >
        {sector.description}
      </motion.p>
    </div>
  );

  // 01 — Financial Services: Full-bleed image, oversized title anchored lower-left
  if (index === 0) {
    return (
      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: MOTION_EASE_OUT }}
        className="relative h-full w-full"
      >
        <motion.div
          {...imageMotionProps}
          style={reduced ? undefined : { y: parallaxY }}
          className="absolute inset-0 -top-6 -bottom-6"
        >
          <Image
            src={sector.imageSrc}
            alt={sector.imageAlt}
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: sector.objectPosition }}
            className="object-cover brightness-[0.9] contrast-[1.05]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#131312] via-[#131312]/55 to-transparent"
        />
        <Container className="relative z-10 flex h-full items-end pb-14 lg:pb-20">
          <div className="max-w-xl">{renderChapterCopy()}</div>
        </Container>
      </motion.article>
    );
  }

  // 02 — Healthcare: Image occupying right two-thirds, large typography on left
  if (index === 1) {
    return (
      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: MOTION_EASE_OUT }}
        className="relative h-full w-full bg-[var(--pml-bg-secondary)]"
      >
        <motion.div
          {...imageMotionProps}
          style={reduced ? undefined : { y: parallaxY }}
          className="absolute top-[112px] right-0 bottom-0 left-[38%] overflow-hidden lg:left-[34%]"
        >
          <Image
            src={sector.imageSrc}
            alt={sector.imageAlt}
            fill
            sizes="68vw"
            style={{ objectPosition: sector.objectPosition }}
            className="object-cover brightness-[0.94] contrast-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[var(--pml-bg-secondary)] to-transparent"
          />
        </motion.div>
        <Container className="relative z-10 flex h-full items-center pt-20">
          <div className="max-w-md">{renderChapterCopy()}</div>
        </Container>
      </motion.article>
    );
  }

  // 03 — Technology: Immersive framed wide image with layered lower-center typography
  if (index === 2) {
    return (
      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: MOTION_EASE_OUT }}
        className="relative flex h-full w-full items-center pt-20"
      >
        <Container className="relative h-[74vh] w-full">
          <motion.div
            {...imageMotionProps}
            style={reduced ? undefined : { y: parallaxY }}
            className="relative h-full w-full overflow-hidden rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)]"
          >
            <Image
              src={sector.imageSrc}
              alt={sector.imageAlt}
              fill
              sizes="92vw"
              style={{ objectPosition: sector.objectPosition }}
              className="object-cover brightness-[0.9] contrast-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131312] via-[#131312]/45 to-transparent"
            />
          </motion.div>
          <div className="absolute right-8 bottom-10 left-8 z-20 max-w-xl sm:right-12 sm:left-12">
            {renderChapterCopy()}
          </div>
        </Container>
      </motion.article>
    );
  }

  // 04 — Education: Editorial 50/50 split composition
  if (index === 3) {
    return (
      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: MOTION_EASE_OUT }}
        className="relative flex h-full w-full items-center bg-[var(--pml-bg-secondary)] pt-20"
      >
        <Container>
          <div className="grid grid-cols-12 items-center gap-8 lg:gap-14">
            <motion.div
              {...imageMotionProps}
              className="relative col-span-6 h-[64vh] overflow-hidden rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)]"
            >
              <Image
                src={sector.imageSrc}
                alt={sector.imageAlt}
                fill
                sizes="48vw"
                style={{ objectPosition: sector.objectPosition }}
                className="object-cover brightness-[0.95]"
              />
            </motion.div>
            <div className="col-span-6 pl-2 lg:pl-6">{renderChapterCopy()}</div>
          </div>
        </Container>
      </motion.article>
    );
  }

  // 05 — Manufacturing: Cinematic full-width image with large top-left number & bottom-right copy
  if (index === 4) {
    return (
      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: MOTION_EASE_OUT }}
        className="relative h-full w-full"
      >
        <motion.div
          {...imageMotionProps}
          style={reduced ? undefined : { y: parallaxY }}
          className="absolute inset-0 -top-6 -bottom-6"
        >
          <Image
            src={sector.imageSrc}
            alt={sector.imageAlt}
            fill
            sizes="100vw"
            style={{ objectPosition: sector.objectPosition }}
            className="object-cover brightness-[0.86] contrast-[1.06]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131312] via-[#131312]/40 to-[#131312]/55"
        />
        <Container className="relative z-10 flex h-full flex-col justify-between pt-32 pb-14 lg:pb-20">
          <span className="font-[family-name:var(--pml-font-display)] text-[clamp(4rem,3rem+4vw,7rem)] font-bold leading-none tracking-[-0.04em] text-[var(--pml-accent)]/90 tabular-nums">
            {sector.number}
          </span>
          <div className="ml-auto max-w-xl text-right">
            <h3 className="font-[family-name:var(--pml-font-display)] text-[clamp(2rem,1.4rem+2.2vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--pml-text-primary)]">
              {sector.title}
            </h3>
            <p className="mt-4 ml-auto max-w-[40ch] text-base leading-[1.65] text-[var(--pml-contrast-bg)] sm:text-lg">
              {sector.description}
            </p>
          </div>
        </Container>
      </motion.article>
    );
  }

  // 06 — Government: Refined dark architectural composition with upper-right frame & bottom-left copy
  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: MOTION_EASE_OUT }}
      className="relative h-full w-full bg-[var(--pml-bg)] pt-28"
    >
      <Container className="relative h-[calc(100svh-8.5rem)]">
        <motion.div
          {...imageMotionProps}
          className="relative ml-auto h-[72%] w-[78%] overflow-hidden rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] lg:w-[68%]"
        >
          <Image
            src={sector.imageSrc}
            alt={sector.imageAlt}
            fill
            sizes="68vw"
            style={{ objectPosition: sector.objectPosition }}
            className="object-cover brightness-[0.9] contrast-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#131312]/80 via-transparent to-transparent"
          />
        </motion.div>

        <div className="absolute bottom-6 left-4 z-20 max-w-lg md:left-8 lg:left-12">
          {renderChapterCopy()}
        </div>
      </Container>
    </motion.article>
  );
}
