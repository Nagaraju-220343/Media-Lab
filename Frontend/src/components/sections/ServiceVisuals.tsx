"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Globe, Shield, Smartphone } from "lucide-react";
import {
  fadeUpVariants,
  MOTION_EASE_OUT,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

/**
 * Editorial placeholder visual compositions for Services that do not yet
 * have a dedicated realistic photograph supplied in /public/images/:
 * - Web Development (02)
 * - Mobile App Development (04)
 * - IT Support & Services (05)
 *
 * Designed strictly within the Warm Graphite & Lime token system without
 * fabricated performance numbers, fake dashboards, or unrelated stock images.
 */

export function WebDevelopmentVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      aria-label="Responsive web interface layout wireframe preview"
      className="overflow-hidden rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)]"
    >
      {/* Browser Window Top Chrome */}
      <motion.div
        variants={fadeUpVariants}
        className="flex items-center justify-between border-b border-[var(--pml-border)] bg-[var(--pml-surface)] px-4 py-3"
      >
        <div className="flex items-center gap-2">
          <Globe
            size={14}
            aria-hidden="true"
            className="text-[var(--pml-accent)]"
          />
          <span className="text-xs font-medium tracking-[0.06em] text-[var(--pml-text-secondary)] uppercase">
            Responsive Web Architecture
          </span>
        </div>
        <span className="text-[11px] text-[var(--pml-text-secondary)]">
          Desktop / Mobile
        </span>
      </motion.div>

      {/* Structured Wireframe Composition */}
      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-12 sm:p-6">
        <motion.div
          variants={fadeUpVariants}
          className="space-y-3 rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg)] p-4 sm:col-span-8"
        >
          <div className="flex items-center justify-between border-b border-[var(--pml-border)] pb-2.5">
            <span className="h-2 w-16 rounded-full bg-[var(--pml-accent)]/75" />
            <div className="flex gap-2">
              <span className="h-2 w-8 rounded-full bg-[var(--pml-border)]" />
              <span className="h-2 w-8 rounded-full bg-[var(--pml-border)]" />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <span className="block h-3.5 w-3/4 rounded-[2px] bg-[var(--pml-text-primary)]/25" />
            <span className="block h-3.5 w-1/2 rounded-[2px] bg-[var(--pml-text-primary)]/15" />
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-3">
            <div className="h-16 rounded-[2px] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)]" />
            <div className="h-16 rounded-[2px] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)]" />
            <div className="h-16 rounded-[2px] border border-[var(--pml-accent)]/45 bg-[var(--pml-surface)]" />
          </div>
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          className="flex flex-col justify-between rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg)] p-4 sm:col-span-4"
        >
          <span className="text-[11px] font-medium tracking-[0.1em] text-[var(--pml-text-secondary)] uppercase">
            Breakpoints
          </span>
          <div className="my-4 space-y-2.5">
            {["1440px Grid", "768px Tablet", "390px Mobile"].map((bp, i) => (
              <motion.div
                key={bp}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.35,
                  delay: 0.1 + i * 0.08,
                  ease: MOTION_EASE_OUT,
                }}
                className="flex items-center justify-between border-b border-[var(--pml-border)] pb-1.5 text-xs"
              >
                <span className="text-[var(--pml-text-primary)]">{bp}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--pml-accent)]" />
              </motion.div>
            ))}
          </div>
          <span className="text-[11px] text-[var(--pml-text-secondary)]">
            Visual asset pending photography
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function MobileAppVisual() {
  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      aria-label="Cross-platform mobile interface prototype preview"
      className="overflow-hidden rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)] p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between border-b border-[var(--pml-border)] pb-3">
        <div className="flex items-center gap-2.5">
          <Smartphone
            size={15}
            aria-hidden="true"
            className="text-[var(--pml-accent)]"
          />
          <span className="text-xs font-medium tracking-[0.08em] text-[var(--pml-text-secondary)] uppercase">
            iOS / Android / Hybrid UX
          </span>
        </div>
        <span className="text-[11px] text-[var(--pml-text-secondary)]">
          Prototype Frame
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <motion.div
          variants={fadeUpVariants}
          className="rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg)] p-4"
        >
          <span className="mb-3 block text-[11px] font-medium tracking-[0.1em] text-[var(--pml-accent)] uppercase">
            Navigation Flow
          </span>
          <div className="space-y-2.5">
            <div className="h-9 rounded-[2px] border border-[var(--pml-border)] bg-[var(--pml-surface)]/60" />
            <div className="grid grid-cols-2 gap-2.5">
              <div className="h-16 rounded-[2px] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)]" />
              <div className="h-16 rounded-[2px] border border-[var(--pml-accent)]/40 bg-[var(--pml-bg-secondary)]" />
            </div>
            <div className="h-8 rounded-[2px] bg-[var(--pml-accent)]/20" />
          </div>
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          className="flex flex-col justify-between rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg)] p-4"
        >
          <div>
            <span className="mb-3 block text-[11px] font-medium tracking-[0.1em] text-[var(--pml-text-secondary)] uppercase">
              Target Platforms
            </span>
            <ul className="space-y-2.5 text-sm text-[var(--pml-text-primary)]">
              <li className="flex items-center justify-between border-b border-[var(--pml-border)] pb-2">
                <span>iOS Native</span>
                <span className="text-xs text-[var(--pml-accent)]">Touch UX</span>
              </li>
              <li className="flex items-center justify-between border-b border-[var(--pml-border)] pb-2">
                <span>Android Native</span>
                <span className="text-xs text-[var(--pml-accent)]">Adaptive</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Hybrid Core</span>
                <span className="text-xs text-[var(--pml-text-secondary)]">
                  Unified
                </span>
              </li>
            </ul>
          </div>
          <span className="mt-4 block text-[11px] text-[var(--pml-text-secondary)]">
            Visual asset pending photography
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ItSupportVisual() {
  const layers = [
    { area: "System Diagnostics", detail: "Continuous monitoring & health checks" },
    { area: "Security Hardening", detail: "Access controls & patch readiness" },
    { area: "Ongoing Resolution", detail: "Structured technical support workflow" },
  ] as const;

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      aria-label="IT support and systems monitoring interface preview"
      className="overflow-hidden rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--pml-border)] bg-[var(--pml-surface)] px-5 py-3">
        <div className="flex items-center gap-2.5">
          <Shield
            size={15}
            aria-hidden="true"
            className="text-[var(--pml-accent)]"
          />
          <span className="text-xs font-medium tracking-[0.08em] text-[var(--pml-text-primary)] uppercase">
            Systems &amp; Support Operations
          </span>
        </div>
        <span className="text-[11px] text-[var(--pml-text-secondary)]">
          Visual asset pending photography
        </span>
      </div>

      <div className="divide-y divide-[var(--pml-border)]">
        {layers.map((item, idx) => (
          <motion.div
            key={item.area}
            variants={fadeUpVariants}
            className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <span className="font-[family-name:var(--pml-font-display)] text-xs text-[var(--pml-accent)] tabular-nums">
                0{idx + 1}
              </span>
              <span className="font-[family-name:var(--pml-font-display)] text-sm font-medium text-[var(--pml-text-primary)]">
                {item.area}
              </span>
            </div>
            <span className="text-xs text-[var(--pml-text-secondary)]">
              {item.detail}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
