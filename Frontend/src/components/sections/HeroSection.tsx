"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { useTheme } from "@/components/shared/ThemeProvider";
import { HERO_CONTENT, HOMEPAGE_META } from "@/data/homepage";
import {
  heroContainerVariants,
  heroItemVariants,
  heroVisualVariants,
} from "@/lib/motion";

/**
 * Typography-led editorial hero for Paris Media Lab with the supplied
 * PML emblem animation integrated into the hero canvas:
 * - Tightened top spacing below the 72px navbar so the entire composition
 *   fits cleanly above the fold.
 * - Animation positioned higher on the right so the Split P emblem sits
 *   alongside the headline while its illuminated floor spans behind the
 *   lower supporting copy and CTAs.
 * - Multi-edge masking + contrast crush removes rectangular GIF borders
 *   while preserving full lime brightness and floor reflection.
 */
export function HeroSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col justify-start overflow-hidden border-b border-[var(--pml-border)] bg-[var(--pml-bg)] pt-[196px] pb-10 sm:pt-[224px] sm:pb-12 md:min-h-[100svh] md:justify-between md:pt-24 md:pb-12 lg:pt-24 lg:pb-12"
    >
      {/* Integrated Background Animation Layer (dark mode) / Editorial Monogram (light mode) */}
      <motion.div
        aria-hidden="true"
        variants={heroVisualVariants}
        initial="hidden"
        animate="visible"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute top-[60px] left-1/2 aspect-[508/336] w-[240px] -translate-x-1/2 sm:top-[64px] sm:w-[300px] md:top-[4.25rem] md:right-[-2%] md:left-auto md:w-[66%] md:max-w-[880px] md:translate-x-0 lg:top-[4rem] lg:right-[0%] lg:w-[62%] xl:top-[4.25rem] xl:right-[1%] xl:w-[59%]"
          style={
            isLight
              ? undefined
              : {
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 22%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 90%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 22%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 90%, transparent 100%)",
                  maskComposite: "intersect",
                  WebkitMaskComposite: "source-in",
                }
          }
        >
          {isLight ? (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,rgba(195,230,75,0.22)_0%,transparent_68%)]">
              <Image
                src="/images/pml-monogram-mono.svg"
                alt=""
                width={180}
                height={180}
                priority
                className="h-28 w-28 object-contain opacity-85 sm:h-36 sm:w-36 md:h-56 md:w-56 lg:h-68 lg:w-68"
              />
            </div>
          ) : prefersReducedMotion ? (
            <div className="flex h-full w-full items-center justify-center opacity-70">
              <Image
                src="/images/pml-monogram.svg"
                alt=""
                width={120}
                height={120}
                priority
                className="h-28 w-28 object-contain sm:h-36 sm:w-36 md:h-52 md:w-52 lg:h-64 lg:w-64"
              />
            </div>
          ) : (
            <>
              <Image
                src="/images/Animated Lime Ribbon Emblem Reveal.gif"
                alt=""
                width={508}
                height={336}
                unoptimized
                priority
                className="h-full w-full object-contain opacity-100 brightness-100 contrast-[1.08] mix-blend-screen motion-reduce:hidden"
              />
              <div className="hidden h-full w-full items-center justify-center opacity-70 motion-reduce:flex">
                <Image
                  src="/images/pml-monogram.svg"
                  alt=""
                  width={120}
                  height={120}
                  priority
                  className="h-28 w-28 object-contain sm:h-36 sm:w-36 md:h-52 md:w-52 lg:h-64 lg:w-64"
                />
              </div>
            </>
          )}
        </div>

        {/* Left-side readability fade behind headline */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background: isLight
              ? "linear-gradient(90deg, var(--pml-bg) 0%, rgba(239, 238, 233, 0.88) 28%, rgba(239, 238, 233, 0) 52%)"
              : "linear-gradient(90deg, #131312 0%, rgba(19, 19, 18, 0.85) 26%, rgba(19, 19, 18, 0) 48%)",
          }}
        />
      </motion.div>

      {/* Foreground Hero Content (z-10 above background + illuminated floor) */}
      <Container className="relative z-10 flex flex-col justify-start gap-8 sm:gap-10 md:flex-1 md:justify-between lg:gap-12">
        {/* Primary Editorial Headline Zone */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="pt-2 md:pt-4 lg:pt-6"
        >
          <motion.div
            variants={heroItemVariants}
            className="mb-4 flex items-center gap-3 sm:mb-5"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[var(--pml-accent)]"
            />
            <span className="text-[var(--pml-text-label)] font-medium tracking-[0.1em] text-[var(--pml-text-secondary)] uppercase">
              {HOMEPAGE_META.tagline}
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={heroItemVariants}
            className={`max-w-[24ch] font-[family-name:var(--pml-font-display)] text-[clamp(2.2rem,1.4rem+2.95vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-[var(--pml-text-primary)] md:max-w-[17ch] lg:max-w-[19ch] ${
              isLight ? "" : "drop-shadow-[0_2px_16px_rgba(19,19,18,0.85)]"
            }`}
          >
            <span className="block">{HERO_CONTENT.headlineLead}</span>
            <span className="mt-1.5 block">
              {HERO_CONTENT.headlineHighlightPrefix}{" "}
              <span className="text-[var(--pml-accent-text)]">
                {HERO_CONTENT.headlineHighlightAccent}
              </span>
            </span>
          </motion.h1>
        </motion.div>

        {/* Lower Editorial Row sitting cleanly across the illuminated floor */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="border-t border-[var(--pml-border)]/80 pt-6 sm:pt-7"
        >
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-8 xl:gap-10">
            <motion.div
              variants={heroItemVariants}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 lg:col-span-6 xl:col-span-7"
            >
              <p
                className={`max-w-[44ch] text-[15px] leading-[1.6] text-[var(--pml-text-primary)] sm:text-base ${
                  isLight ? "" : "drop-shadow-[0_1px_12px_rgba(19,19,18,0.95)]"
                }`}
              >
                {HERO_CONTENT.supportingPrimary}
              </p>
              <p
                className={`max-w-[44ch] text-[15px] leading-[1.6] text-[var(--pml-text-secondary)] sm:text-base ${
                  isLight ? "" : "drop-shadow-[0_1px_12px_rgba(19,19,18,0.95)]"
                }`}
              >
                {HERO_CONTENT.supportingSecondary}
              </p>
            </motion.div>

            <motion.div
              variants={heroItemVariants}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 lg:col-span-6 lg:justify-end xl:col-span-5"
            >
              <Link
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--pml-radius-sm)] bg-[var(--pml-accent)] px-6 py-3.5 text-[var(--pml-text-ui)] font-semibold text-[var(--pml-contrast-text)] transition-colors duration-200 hover:bg-[var(--pml-accent-hover)] active:bg-[var(--pml-accent-active)]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-out group-hover:translate-x-1"
                />
              </Link>

              <Link
                href={HERO_CONTENT.secondaryCta.href}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg)]/85 px-6 py-3.5 text-[var(--pml-text-ui)] font-medium text-[var(--pml-text-primary)] transition-colors duration-200 hover:border-[var(--pml-text-secondary)]/60 hover:bg-[var(--pml-surface)]"
              >
                <span>{HERO_CONTENT.secondaryCta.label}</span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="text-[var(--pml-text-secondary)] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--pml-text-primary)]"
                />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
