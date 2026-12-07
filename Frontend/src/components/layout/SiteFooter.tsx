"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/shared/BrandMark";
import { Container } from "@/components/shared/Container";
import { useTheme } from "@/components/shared/ThemeProvider";
import { FOOTER_CONTENT, HOMEPAGE_META } from "@/data/homepage";
import {
  MOTION_EASE_OUT,
  fadeUpVariants,
  staggerContainerVariants,
} from "@/lib/motion";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pml-accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--pml-bg)]";

/**
 * Three-layer editorial footer for Paris Media Lab:
 * - Layer A: Large Bricolage Grotesque closing brand statement
 * - Layer B: Brand identity + verified navigation + verified contact details
 * - Layer C: Understated copyright & back-to-top utility strip
 */
export function SiteFooter() {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-label="Site footer"
      className="relative overflow-x-clip border-t border-[var(--pml-border)] bg-[var(--pml-bg)] text-[var(--pml-text-primary)]"
    >
      <Container>
        {/* Layer A — Large Closing Statement */}
        <div className="pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: MOTION_EASE_OUT }}
            className="mb-4 flex items-center gap-3"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--pml-accent)]"
            />
            <span className="text-[11px] font-medium tracking-[0.18em] text-[var(--pml-text-secondary)] uppercase">
              {FOOTER_CONTENT.eyebrow}
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.p
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 24 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.65,
                ease: MOTION_EASE_OUT,
              }}
              className="font-[family-name:var(--pml-font-display)] text-[clamp(2.35rem,8.8vw,7.75rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-[var(--pml-text-primary)] uppercase select-none"
            >
              {FOOTER_CONTENT.closingStatement}
            </motion.p>
          </div>
        </div>

        {/* Layer B — Functional Editorial Footer Content */}
        <motion.div
          variants={staggerContainerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="grid grid-cols-1 gap-10 border-t border-[var(--pml-border)] py-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-12"
        >
          {/* Brand Identity & Original Tagline */}
          <motion.div
            variants={fadeUpVariants}
            className="flex flex-col items-start gap-5 sm:col-span-2 lg:col-span-5"
          >
            <Link
              href="#home"
              aria-label="Paris Media Lab — Back to homepage"
              className={`inline-flex items-center rounded-[var(--pml-radius-sm)] py-1 transition-opacity duration-200 hover:opacity-90 ${FOCUS_RING}`}
            >
              <BrandMark
                variant="horizontal"
                tone={theme === "light" ? "light-bg" : "dark-bg"}
              />
            </Link>

            <p className="max-w-[34ch] text-base leading-[1.6] text-[var(--pml-text-secondary)]">
              {HOMEPAGE_META.tagline}
            </p>
          </motion.div>

          {/* Navigation Column */}
          <motion.nav
            variants={fadeUpVariants}
            aria-label="Footer navigation"
            className="lg:col-span-3"
          >
            <h2 className="mb-4 text-xs font-medium tracking-[0.16em] text-[var(--pml-text-secondary)] uppercase">
              {FOOTER_CONTENT.navigationHeading}
            </h2>

            <ul className="flex flex-col gap-1.5">
              {FOOTER_CONTENT.navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group relative inline-flex min-h-[38px] items-center rounded-[var(--pml-radius-sm)] py-1 text-[15px] font-medium text-[var(--pml-text-secondary)] transition-colors duration-200 hover:text-[var(--pml-text-primary)] ${FOCUS_RING}`}
                  >
                    <span className="relative">
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[var(--pml-accent)] transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Verified Contact Column */}
          <motion.div variants={fadeUpVariants} className="lg:col-span-4">
            <h2 className="mb-4 text-xs font-medium tracking-[0.16em] text-[var(--pml-text-secondary)] uppercase">
              {FOOTER_CONTENT.contactHeading}
            </h2>

            <div className="flex flex-col items-start gap-3">
              <a
                href={FOOTER_CONTENT.emailHref}
                className={`group relative inline-flex min-h-[38px] items-center gap-2 rounded-[var(--pml-radius-sm)] py-1 text-base font-medium text-[var(--pml-text-primary)] transition-colors duration-200 hover:text-[var(--pml-accent)] sm:text-lg ${FOCUS_RING}`}
              >
                <span className="relative">
                  {FOOTER_CONTENT.emailLabel}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[var(--pml-accent)] transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--pml-accent)] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={FOOTER_CONTENT.phoneHref}
                className={`group relative inline-flex min-h-[36px] items-center rounded-[var(--pml-radius-sm)] py-1 text-[15px] text-[var(--pml-text-secondary)] transition-colors duration-200 hover:text-[var(--pml-text-primary)] ${FOCUS_RING}`}
              >
                <span className="relative">
                  {FOOTER_CONTENT.phoneLabel}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[var(--pml-accent)] transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </span>
              </a>

              <p className="pt-1 text-sm text-[var(--pml-text-secondary)]">
                {FOOTER_CONTENT.location}
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Layer C — Bottom Utility Strip */}
        <div className="flex flex-col gap-4 border-t border-[var(--pml-border)] py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--pml-text-secondary)]">
            &copy; {currentYear} {FOOTER_CONTENT.copyrightOwner}. All rights
            reserved.
          </p>

          <Link
            href="#home"
            className={`group inline-flex min-h-[36px] items-center gap-2 self-start rounded-[var(--pml-radius-sm)] text-xs font-medium tracking-[0.1em] text-[var(--pml-text-secondary)] uppercase transition-colors duration-200 hover:text-[var(--pml-accent)] sm:self-auto ${FOCUS_RING}`}
          >
            <span>{FOOTER_CONTENT.backToTopLabel}</span>
            <ArrowUp
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
