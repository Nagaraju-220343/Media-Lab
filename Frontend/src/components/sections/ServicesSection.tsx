"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { ImageReveal } from "@/components/shared/ImageReveal";
import {
  ItSupportVisual,
  MobileAppVisual,
  WebDevelopmentVisual,
} from "@/components/sections/ServiceVisuals";
import { SERVICES_CONTENT, type ServiceItem } from "@/data/homepage";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Continuous scroll-driven Services journey (Task 07).
 *
 * Desktop (lg+):
 * - Five equally paced milestones connected by one continuous serpentine SVG
 *   pathway down the center axis, drawn progressively via useScroll + useSpring
 *   pathLength without expensive scroll-frame React re-renders.
 * - Visual focus alternates right / left / right / left / right around the
 *   central spine while preserving exact copy and milestone pairing.
 *
 * Mobile & Tablet (<lg):
 * - Transforms into a clean left-rail vertical timeline with progressive
 *   scroll-drawn indicator line and stacked visual + copy per milestone.
 */
export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [journeyMetrics, setJourneyMetrics] = useState<{
    height: number;
    nodeYs: number[];
  }>({
    height: 1800,
    nodeYs: [180, 540, 900, 1260, 1620],
  });
  const [totalPathLength, setTotalPathLength] = useState(1600);
  const desktopJourneyRef = useRef<HTMLDivElement | null>(null);
  const mobileTimelineRef = useRef<HTMLDivElement | null>(null);
  const limePathRef = useRef<SVGPathElement | null>(null);
  const desktopRowRefs = useRef<Array<HTMLElement | null>>([]);
  const mobileRowRefs = useRef<Array<HTMLElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();

  // Measure actual rendered height & milestone centers so SVG uses 1:1 CSS pixels
  useEffect(() => {
    const container = desktopJourneyRef.current;
    if (!container) return;

    const measure = () => {
      const height = Math.max(container.offsetHeight, 400);
      const nodeYs = SERVICES_CONTENT.items.map((_, idx) => {
        const row = desktopRowRefs.current[idx];
        if (row && row.offsetHeight > 0) {
          return row.offsetTop + row.offsetHeight * 0.5;
        }
        return height * ((idx * 2 + 1) / 10);
      });

      setJourneyMetrics((prev) => {
        if (
          Math.abs(prev.height - height) < 1 &&
          prev.nodeYs.every((y, i) => Math.abs(y - nodeYs[i]) < 1)
        ) {
          return prev;
        }
        return { height, nodeYs };
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const pathwayD = useMemo(() => {
    const ys = journeyMetrics.nodeYs;
    if (ys.length === 0) return "";
    const xs = ys.map((_, idx) => (idx % 2 === 0 ? 110 : 50));
    let d = `M ${xs[0]} ${ys[0]}`;
    for (let i = 1; i < ys.length; i += 1) {
      const x0 = xs[i - 1];
      const y0 = ys[i - 1];
      const x1 = xs[i];
      const y1 = ys[i];
      const midY = (y0 + y1) / 2;
      d += ` C ${x0} ${midY}, ${x1} ${midY}, ${x1} ${y1}`;
    }
    return d;
  }, [journeyMetrics.nodeYs]);

  useEffect(() => {
    const pathEl = limePathRef.current;
    if (!pathEl) return;
    const len = pathEl.getTotalLength();
    if (Number.isFinite(len) && len > 0) {
      setTotalPathLength(len);
    }
  }, [pathwayD]);

  // Continuous SVG pathway scroll progress (Desktop)
  const { scrollYProgress: desktopScrollProgress } = useScroll({
    target: desktopJourneyRef,
    offset: ["start 65%", "end 65%"],
  });
  const desktopPathLength = useSpring(desktopScrollProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });
  const desktopDashOffset = useTransform(
    desktopPathLength,
    [0, 1],
    [totalPathLength, 0],
  );

  // Continuous vertical timeline scroll progress (Mobile/Tablet)
  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileTimelineRef,
    offset: ["start 70%", "end 75%"],
  });
  const mobileLineScale = useSpring(mobileScrollProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  // Active & completed milestone detection via IntersectionObserver
  useEffect(() => {
    const targets = [
      ...desktopRowRefs.current,
      ...mobileRowRefs.current,
    ].filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(
          (e) => e.isIntersecting && e.boundingClientRect.height > 0,
        );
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

        const idxAttr = closest.target.getAttribute("data-service-index");
        if (idxAttr !== null) {
          const parsed = Number.parseInt(idxAttr, 10);
          if (!Number.isNaN(parsed)) {
            setActiveIndex(parsed);
          }
        }
      },
      {
        rootMargin: "-32% 0px -32% 0px",
        threshold: [0, 0.25, 0.5],
      },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-x-clip border-b border-[var(--pml-border)] bg-[var(--pml-bg-secondary)]"
    >
      {/* Subtle tonal transition from Integrated Platforms (#131312 -> #1A1A18) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[var(--pml-bg)]/55 to-transparent"
      />

      {/* ================================================================
          SECTION INTRODUCTION
         ================================================================ */}
      <div className="relative z-10 border-b border-[var(--pml-border)] py-20 sm:py-24 lg:py-28">
        <Container>
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12"
          >
            <motion.div variants={fadeUpVariants} className="lg:col-span-6">
              <div className="mb-5 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--pml-accent)]"
                />
                <span className="text-[var(--pml-text-label)] font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
                  {SERVICES_CONTENT.eyebrow}
                </span>
              </div>

              <h2
                id="services-heading"
                className="font-[family-name:var(--pml-font-display)] text-[clamp(2.5rem,1.75rem+2.8vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--pml-text-primary)]"
              >
                {SERVICES_CONTENT.heading}
              </h2>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="space-y-3 lg:col-span-6 lg:border-l lg:border-[var(--pml-border)] lg:pl-10"
            >
              <p className="font-[family-name:var(--pml-font-display)] text-[clamp(1.375rem,1.15rem+0.7vw,1.875rem)] font-medium leading-[1.22] tracking-[-0.015em] text-[var(--pml-text-primary)]">
                {SERVICES_CONTENT.supportingHeading}
              </p>
              <p className="max-w-[52ch] text-[15px] leading-[1.65] text-[var(--pml-text-secondary)] sm:text-base">
                {SERVICES_CONTENT.supportingCopy}
              </p>
            </motion.div>
          </motion.div>
        </Container>
      </div>

      {/* ================================================================
          DESKTOP CONTINUOUS SERPENTINE PATHWAY (lg+)
         ================================================================ */}
      <div className="relative z-10 hidden py-16 lg:block lg:py-24">
        <Container>
          <div ref={desktopJourneyRef} className="relative">
            {/* Center Continuous SVG Pathway Spine aligned 1:1 with 160px width */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-40 -translate-x-1/2"
            >
              <svg
                width={160}
                height={journeyMetrics.height}
                viewBox={`0 0 160 ${journeyMetrics.height}`}
                className="h-full w-full"
              >
                {/* Base architectural track */}
                <path
                  d={pathwayD}
                  fill="none"
                  stroke="var(--pml-border)"
                  strokeWidth="1.5"
                />

                {/* Progressive scroll-drawn lime pathway */}
                {prefersReducedMotion ? (
                  <path
                    ref={limePathRef}
                    d={pathwayD}
                    fill="none"
                    stroke="#C3E64B"
                    strokeWidth="2"
                  />
                ) : (
                  <motion.path
                    ref={limePathRef}
                    d={pathwayD}
                    fill="none"
                    stroke="#C3E64B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={totalPathLength}
                    style={{ strokeDashoffset: desktopDashOffset }}
                  />
                )}
              </svg>
            </div>

            {/* Five Equal-Rhythm Milestones along the Pathway */}
            <div className="relative z-10 grid grid-rows-5">
              {SERVICES_CONTENT.items.map((service, idx) => {
                const isVisualRight = idx % 2 === 0;
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;

                return (
                  <article
                    key={service.id}
                    ref={(el) => {
                      desktopRowRefs.current[idx] = el;
                    }}
                    data-service-index={idx}
                    className={cn(
                      "relative grid grid-cols-12 items-center gap-6 py-12 transition-colors duration-300",
                      isActive && "bg-[var(--pml-surface)]/25",
                    )}
                  >
                    {/* Milestone Node Anchor positioned on the SVG curve */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute top-1/2 left-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-medium tracking-wider tabular-nums transition-all duration-300",
                        isVisualRight
                          ? "translate-x-[calc(-50%+30px)]"
                          : "translate-x-[calc(-50%-30px)]",
                        isActive
                          ? "border-[var(--pml-accent)] bg-[var(--pml-accent)] text-[var(--pml-contrast-text)]"
                          : isCompleted
                            ? "border-[var(--pml-accent)]/60 bg-[var(--pml-bg)] text-[var(--pml-accent)]"
                            : "border-[var(--pml-border)] bg-[var(--pml-bg-secondary)] text-[var(--pml-text-secondary)]",
                      )}
                    >
                      {service.number}
                    </div>

                    {/* Text Block */}
                    <motion.div
                      variants={staggerContainerVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={VIEWPORT_ONCE}
                      className={cn(
                        "col-span-5 transition-opacity duration-300",
                        isVisualRight
                          ? "order-1 pr-6 text-right"
                          : "order-2 col-start-8 pl-6 text-left",
                        isActive || isCompleted
                          ? "opacity-100"
                          : "opacity-65 hover:opacity-95",
                      )}
                    >
                      <motion.div
                        variants={fadeUpVariants}
                        className={cn(
                          "mb-3 flex items-center gap-3",
                          isVisualRight ? "justify-end" : "justify-start",
                        )}
                      >
                        <span
                          className={cn(
                            "font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.14em] tabular-nums uppercase transition-colors duration-200",
                            isActive
                              ? "text-[var(--pml-accent)]"
                              : isCompleted
                                ? "text-[var(--pml-accent)]/75"
                                : "text-[var(--pml-text-secondary)]",
                          )}
                        >
                          Milestone {service.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-px transition-all duration-300",
                            isActive
                              ? "w-8 bg-[var(--pml-accent)]"
                              : "w-4 bg-[var(--pml-border)]",
                          )}
                        />
                      </motion.div>

                      <motion.h3
                        variants={fadeUpVariants}
                        className={cn(
                          "font-[family-name:var(--pml-font-display)] text-[clamp(1.65rem,1.25rem+1.1vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.02em] transition-colors duration-200",
                          isActive
                            ? "text-[var(--pml-text-primary)]"
                            : "text-[var(--pml-text-primary)]/85",
                        )}
                      >
                        {service.title}
                      </motion.h3>

                      <motion.p
                        variants={fadeUpVariants}
                        className={cn(
                          "mt-4 max-w-[44ch] text-base leading-[1.65]",
                          isVisualRight && "ml-auto",
                          isActive
                            ? "text-[var(--pml-text-primary)]/85"
                            : "text-[var(--pml-text-secondary)]",
                        )}
                      >
                        {service.description}
                      </motion.p>
                    </motion.div>

                    {/* Visual Block */}
                    <div
                      className={cn(
                        "col-span-5",
                        isVisualRight
                          ? "order-2 col-start-8 pl-6"
                          : "order-1 pr-6",
                      )}
                    >
                      <ServiceMilestoneVisual service={service} index={idx} />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </div>

      {/* ================================================================
          MOBILE & TABLET VERTICAL TIMELINE (<lg)
         ================================================================ */}
      <div className="relative z-10 py-14 sm:py-16 lg:hidden">
        <Container>
          <div
            ref={mobileTimelineRef}
            className="relative pl-10 sm:pl-12"
          >
            {/* Left Vertical Connecting Timeline Rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3.5 w-[2px] bg-[var(--pml-border)] sm:left-4"
            >
              {prefersReducedMotion ? (
                <div className="h-full w-full bg-[var(--pml-accent)]" />
              ) : (
                <motion.div
                  style={{
                    scaleY: mobileLineScale,
                    transformOrigin: "top",
                  }}
                  className="h-full w-full bg-[var(--pml-accent)]"
                />
              )}
            </div>

            <div className="space-y-12 sm:space-y-14">
              {SERVICES_CONTENT.items.map((service, idx) => {
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;

                return (
                  <article
                    key={service.id}
                    ref={(el) => {
                      mobileRowRefs.current[idx] = el;
                    }}
                    data-service-index={idx}
                    className="relative space-y-5"
                  >
                    {/* Timeline Marker */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-1 -left-10 flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-medium tabular-nums transition-colors duration-300 sm:-left-12 sm:h-8 sm:w-8",
                        isActive
                          ? "border-[var(--pml-accent)] bg-[var(--pml-accent)] text-[var(--pml-contrast-text)]"
                          : isCompleted
                            ? "border-[var(--pml-accent)]/60 bg-[var(--pml-bg)] text-[var(--pml-accent)]"
                            : "border-[var(--pml-border)] bg-[var(--pml-bg-secondary)] text-[var(--pml-text-secondary)]",
                      )}
                    >
                      {service.number}
                    </span>

                    <ServiceMilestoneVisual service={service} index={idx} />

                    <motion.div
                      variants={fadeUpVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={VIEWPORT_ONCE}
                      className="space-y-2.5"
                    >
                      <span className="block font-[family-name:var(--pml-font-display)] text-xs font-medium tracking-[0.12em] text-[var(--pml-accent)] tabular-nums uppercase">
                        Milestone {service.number}
                      </span>
                      <h3 className="font-[family-name:var(--pml-font-display)] text-[clamp(1.375rem,1.15rem+0.75vw,1.75rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--pml-text-primary)]">
                        {service.title}
                      </h3>
                      <p className="max-w-[52ch] text-[15px] leading-[1.65] text-[var(--pml-text-secondary)] sm:text-base">
                        {service.description}
                      </p>
                    </motion.div>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </div>

      {/* ================================================================
          CLOSING CTA BAR
         ================================================================ */}
      <div className="relative z-10 border-t border-[var(--pml-border)] bg-[var(--pml-bg)]/45 py-10 sm:py-12">
        <Container>
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
          >
            <p className="max-w-[52ch] text-sm text-[var(--pml-text-secondary)] sm:text-base">
              {SERVICES_CONTENT.supportingCopy}
            </p>
            <Link
              href={SERVICES_CONTENT.ctaHref}
              className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--pml-radius-sm)] bg-[var(--pml-accent)] px-6 py-3.5 text-[var(--pml-text-ui)] font-semibold text-[var(--pml-contrast-text)] transition-colors duration-200 hover:bg-[var(--pml-accent-hover)] active:bg-[var(--pml-accent-active)]"
            >
              <span>{SERVICES_CONTENT.ctaLabel}</span>
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}

/**
 * Renders the appropriate visual for each service milestone with varied proportions.
 */
function ServiceMilestoneVisual({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  if (service.imageSrc) {
    return (
      <ImageReveal className="rounded-[var(--pml-radius-sm)] bg-[var(--pml-bg)]">
        <div
          className={cn(
            "relative w-full",
            index === 2 ? "aspect-[16/9]" : "aspect-[16/10]",
          )}
        >
          <Image
            src={service.imageSrc}
            alt={service.imageAlt ?? service.title}
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            style={{ objectPosition: service.objectPosition }}
            className="object-cover brightness-[0.96] contrast-[1.03]"
          />
        </div>
      </ImageReveal>
    );
  }

  if (service.id === "web-development") {
    return <WebDevelopmentVisual />;
  }

  if (service.id === "mobile-app-development") {
    return <MobileAppVisual />;
  }

  return <ItSupportVisual />;
}
