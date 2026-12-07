"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { BrandMark } from "@/components/shared/BrandMark";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { useTheme } from "@/components/shared/ThemeProvider";
import { HEADER_CTA, PRIMARY_NAV_ITEMS } from "@/data/homepage";
import { MOTION_EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Primary navigation header for Paris Media Lab.
 * Transparent over the top of the dark hero, transitioning smoothly
 * to solid graphite with a hairline border upon scrolling.
 */
export function SiteHeader() {
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavSelect = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ease-out",
        scrolled || mobileOpen
          ? "border-b border-[var(--pml-border)] bg-[var(--pml-bg)]/95 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link
          href="#home"
          onClick={() => handleNavSelect("#home")}
          aria-label="Paris Media Lab — Home"
          className="inline-flex shrink-0 items-center rounded-[var(--pml-radius-sm)] py-1"
        >
          <BrandMark
            variant="horizontal"
            tone={theme === "light" ? "light-bg" : "dark-bg"}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex lg:gap-8"
        >
          <ul className="flex items-center gap-6 lg:gap-8">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => handleNavSelect(item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group relative inline-flex py-1.5 text-[var(--pml-text-ui)] font-medium transition-colors duration-200",
                      isActive
                        ? "text-[var(--pml-text-primary)]"
                        : "text-[var(--pml-text-secondary)] hover:text-[var(--pml-text-primary)]",
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--pml-accent)] transition-transform duration-200 ease-out",
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <Link
              href={HEADER_CTA.href}
              onClick={() => handleNavSelect(HEADER_CTA.href)}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-[var(--pml-radius-sm)] bg-[var(--pml-accent)] px-4 py-2 text-[var(--pml-text-ui)] font-semibold text-[var(--pml-contrast-text)] transition-colors duration-200 hover:bg-[var(--pml-accent-hover)] active:bg-[var(--pml-accent-active)]"
            >
              {HEADER_CTA.label}
            </Link>
          </div>
        </nav>

        {/* Mobile Actions: Theme Toggle + Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle className="h-11 w-11" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)] text-[var(--pml-text-primary)] transition-colors duration-200 hover:bg-[var(--pml-surface)]"
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-primary-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: MOTION_EASE_OUT }}
            className="border-t border-[var(--pml-border)] bg-[var(--pml-bg)] md:hidden"
          >
            <Container className="py-6">
              <nav aria-label="Mobile navigation">
                <ul className="flex flex-col divide-y divide-[var(--pml-border)] border-b border-[var(--pml-border)]">
                  {PRIMARY_NAV_ITEMS.map((item) => {
                    const isActive = activeHref === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => handleNavSelect(item.href)}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "flex min-h-[48px] items-center justify-between py-3 text-base font-medium transition-colors duration-200",
                            isActive
                              ? "text-[var(--pml-text-primary)]"
                              : "text-[var(--pml-text-secondary)] hover:text-[var(--pml-text-primary)]",
                          )}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 rounded-full bg-[var(--pml-accent)]"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6">
                  <Link
                    href={HEADER_CTA.href}
                    onClick={() => handleNavSelect(HEADER_CTA.href)}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--pml-radius-sm)] bg-[var(--pml-accent)] px-5 py-3 text-base font-semibold text-[var(--pml-contrast-text)] transition-colors duration-200 hover:bg-[var(--pml-accent-hover)] active:bg-[var(--pml-accent-active)]"
                  >
                    {HEADER_CTA.label}
                  </Link>
                </div>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
