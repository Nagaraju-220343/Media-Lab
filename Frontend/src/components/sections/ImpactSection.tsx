"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { IMPACT_CONTENT } from "@/data/homepage";
import {
  fadeUpVariants,
  MOTION_EASE_OUT,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface AnimatedMetricValueProps {
  target: number;
  suffix: string;
  active: boolean;
  delay?: number;
}

/**
 * Counts up smoothly from 0 to target once when the section first enters view,
 * landing on the exact target number without React re-renders per animation frame.
 * Initial/SSR markup renders target so essential metrics remain visible if JS or
 * animations are disabled, and respects prefers-reduced-motion.
 */
function AnimatedMetricValue({
  target,
  suffix,
  active,
  delay = 0,
}: AnimatedMetricValueProps) {
  const prefersReducedMotion = useReducedMotion();
  const numberRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || !active || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const controls = animate(0, target, {
      duration: 1.05,
      delay,
      ease: MOTION_EASE_OUT,
      onUpdate: (latest) => {
        if (numberRef.current) {
          numberRef.current.textContent = String(Math.round(latest));
        }
      },
      onComplete: () => {
        if (numberRef.current) {
          numberRef.current.textContent = String(target);
        }
      },
    });

    return () => controls.stop();
  }, [active, delay, prefersReducedMotion, target]);

  return (
    <span className="tabular-nums">
      <span ref={numberRef}>{target}</span>
      <span className="text-[var(--pml-accent)]">{suffix}</span>
    </span>
  );
}

/**
 * Editorial Impact & Results section (Task 08).
 *
 * Uses monumental Bricolage Grotesque typography as the primary visual anchor
 * (60+ dominant anchor paired with asymmetric 10+, 100%, and 98% layout)
 * and scroll-once Framer Motion count-up animations.
 */
export function ImpactSection() {
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(metricsRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  const [deployments, markets, secured, retention] = IMPACT_CONTENT.metrics;

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="relative overflow-hidden border-b border-[var(--pml-border)] bg-[var(--pml-bg)] py-20 sm:py-24 lg:py-28"
    >
      {/* Restrained ambient lime-graphite depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 22% 56%, rgba(195, 230, 75, 0.055) 0%, rgba(19, 19, 18, 0) 58%)",
        }}
      />

      <Container className="relative z-10">
        {/* Section Introduction */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-12"
        >
          <motion.div variants={fadeUpVariants} className="lg:col-span-6">
            <h2
              id="impact-heading"
              className="font-[family-name:var(--pml-font-display)] text-[clamp(2.35rem,1.65rem+2.5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--pml-text-primary)]"
            >
              {IMPACT_CONTENT.headingLead}{" "}
              <span className="text-[var(--pml-accent)]">
                {IMPACT_CONTENT.headingAccent}
              </span>
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-[1.65] text-[var(--pml-text-secondary)] sm:text-lg">
              {IMPACT_CONTENT.intro}
            </p>
          </motion.div>

          <motion.div
            variants={fadeUpVariants}
            className="hidden lg:col-span-6 lg:block lg:border-l lg:border-[var(--pml-border)] lg:pl-10"
          >
            <p className="max-w-[52ch] text-base leading-[1.65] text-[var(--pml-text-secondary)]">
              {IMPACT_CONTENT.closingStatement}
            </p>
          </motion.div>
        </motion.div>

        {/* Connecting Lime Accent Rule */}
        <div
          aria-hidden="true"
          className="relative h-px w-full bg-[var(--pml-border)]"
        >
          <motion.span
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.75, ease: MOTION_EASE_OUT }}
            style={{ transformOrigin: "left" }}
            className="block h-[2px] w-1/3 -translate-y-[0.5px] bg-[var(--pml-accent)]"
          />
        </div>

        {/* Asymmetric Editorial Statistics Composition */}
        <div
          ref={metricsRef}
          className="grid grid-cols-1 border-b border-[var(--pml-border)] lg:grid-cols-12"
        >
          {/* Dominant Visual Anchor: 60+ Successful Deployments */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col justify-between border-b border-[var(--pml-border)] py-10 sm:py-12 lg:col-span-6 lg:border-r lg:border-b-0 lg:py-16 lg:pr-12"
          >
            <div
              aria-label={`${deployments.value}${deployments.suffix} ${deployments.label}`}
            >
              <div className="font-[family-name:var(--pml-font-display)] text-[clamp(4.5rem,3rem+5.2vw,8rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[var(--pml-text-primary)]">
                <AnimatedMetricValue
                  target={deployments.value}
                  suffix={deployments.suffix}
                  active={inView}
                />
              </div>
              <motion.p
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                transition={{ delay: 0.12 }}
                className="mt-5 font-[family-name:var(--pml-font-display)] text-xl font-medium text-[var(--pml-text-secondary)] sm:text-2xl"
              >
                {deployments.label}
              </motion.p>
            </div>

            <div className="mt-10 hidden items-center gap-3 lg:flex">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--pml-accent)]"
              />
              <span className="text-xs font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
                01 / 04
              </span>
            </div>
          </motion.div>

          {/* Secondary Asymmetric Group (10+, 100%, 98%) */}
          <div className="flex flex-col justify-between lg:col-span-6">
            {/* Upper Pair: 10+ and 100% */}
            <div className="grid grid-cols-1 divide-y divide-[var(--pml-border)] border-b border-[var(--pml-border)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <motion.div
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                transition={{ delay: 0.08 }}
                aria-label={`${markets.value}${markets.suffix} ${markets.label}`}
                className="py-8 sm:px-8 sm:py-10 sm:first:pl-0 lg:px-10 lg:py-12"
              >
                <div className="font-[family-name:var(--pml-font-display)] text-[clamp(3rem,2.2rem+2.3vw,4.5rem)] font-semibold leading-none tracking-[-0.03em] text-[var(--pml-text-primary)]">
                  <AnimatedMetricValue
                    target={markets.value}
                    suffix={markets.suffix}
                    active={inView}
                    delay={0.08}
                  />
                </div>
                <p className="mt-3 text-sm font-medium tracking-[0.04em] text-[var(--pml-text-secondary)] sm:text-base">
                  {markets.label}
                </p>
              </motion.div>

              <motion.div
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                transition={{ delay: 0.16 }}
                aria-label={`${secured.value}${secured.suffix} ${secured.label}`}
                className="py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12"
              >
                <div className="font-[family-name:var(--pml-font-display)] text-[clamp(3rem,2.2rem+2.3vw,4.5rem)] font-semibold leading-none tracking-[-0.03em] text-[var(--pml-text-primary)]">
                  <AnimatedMetricValue
                    target={secured.value}
                    suffix={secured.suffix}
                    active={inView}
                    delay={0.16}
                  />
                </div>
                <p className="mt-3 text-sm font-medium tracking-[0.04em] text-[var(--pml-text-secondary)] sm:text-base">
                  {secured.label}
                </p>
              </motion.div>
            </div>

            {/* Lower Horizontal Feature Metric: 98% Client Retention Rate */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              transition={{ delay: 0.24 }}
              aria-label={`${retention.value}${retention.suffix} ${retention.label}`}
              className="flex flex-col justify-between gap-4 py-8 sm:flex-row sm:items-end sm:py-10 lg:px-10 lg:py-12"
            >
              <div className="font-[family-name:var(--pml-font-display)] text-[clamp(3.25rem,2.4rem+2.6vw,5rem)] font-semibold leading-none tracking-[-0.03em] text-[var(--pml-text-primary)]">
                <AnimatedMetricValue
                  target={retention.value}
                  suffix={retention.suffix}
                  active={inView}
                  delay={0.24}
                />
              </div>

              <div className="flex items-center gap-3 sm:pb-2">
                <span
                  aria-hidden="true"
                  className="hidden h-px w-8 bg-[var(--pml-accent)] sm:block"
                />
                <p className="font-[family-name:var(--pml-font-display)] text-base font-medium text-[var(--pml-text-secondary)] sm:text-lg">
                  {retention.label}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile / Tablet Closing Statement */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-8 max-w-[56ch] text-[15px] leading-[1.65] text-[var(--pml-text-secondary)] lg:hidden"
        >
          {IMPACT_CONTENT.closingStatement}
        </motion.p>
      </Container>
    </section>
  );
}
