"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Building2,
  Database,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  fadeUpVariants,
  MOTION_EASE_OUT,
  panelSwitchVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { cn } from "@/lib/cn";

/* ==========================================================================
   01 — ERP SOLUTIONS PREVIEW
   Realistic enterprise workspace showing Finance, HR, Supply Chain, and
   Procurement modules without fabricated figures or fake customer records.
   ========================================================================== */

const ERP_MODULES = [
  {
    id: "finance",
    label: "Finance",
    icon: Building2,
    summary: "Unified ledger, expense workflows, and real-time operational visibility.",
    rows: [
      { code: "FIN-01", area: "General Ledger", status: "Synchronized" },
      { code: "FIN-02", area: "Budget Allocation", status: "Active" },
      { code: "FIN-03", area: "Invoice Reconciliation", status: "Verified" },
    ],
  },
  {
    id: "hr",
    label: "HR",
    icon: Users,
    summary: "Centralized directory, role structures, and workforce coordination.",
    rows: [
      { code: "HR-01", area: "Team Directory", status: "Unified" },
      { code: "HR-02", area: "Role Permissions", status: "Configured" },
      { code: "HR-03", area: "Resource Scheduling", status: "Active" },
    ],
  },
  {
    id: "supply-chain",
    label: "Supply Chain",
    icon: Layers,
    summary: "Connected inventory flows and operational dispatch tracking.",
    rows: [
      { code: "SUP-01", area: "Inventory Routing", status: "Connected" },
      { code: "SUP-02", area: "Warehouse Sync", status: "Real-Time" },
      { code: "SUP-03", area: "Fulfillment Queue", status: "Active" },
    ],
  },
  {
    id: "procurement",
    label: "Procurement",
    icon: Briefcase,
    summary: "Structured vendor approvals and purchase order lifecycles.",
    rows: [
      { code: "PRC-01", area: "Vendor Registry", status: "Approved" },
      { code: "PRC-02", area: "Requisition Flow", status: "Active" },
      { code: "PRC-03", area: "Contract Archive", status: "Indexed" },
    ],
  },
] as const;

export function ErpWorkspacePreview() {
  const [activeId, setActiveId] = useState<(typeof ERP_MODULES)[number]["id"]>(
    "finance",
  );
  const activeModule =
    ERP_MODULES.find((m) => m.id === activeId) ?? ERP_MODULES[0];

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="overflow-hidden rounded-[var(--pml-radius-md)] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)]"
    >
      {/* Workspace Header Bar */}
      <motion.div
        variants={fadeUpVariants}
        className="flex items-center justify-between gap-4 border-b border-[var(--pml-border)] bg-[var(--pml-surface)] px-4 py-3 sm:px-6"
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[var(--pml-accent)]"
          />
          <span className="font-[family-name:var(--pml-font-display)] text-sm font-medium text-[var(--pml-text-primary)]">
            Enterprise Resource Workspace
          </span>
        </div>
        <span className="text-xs font-medium tracking-[0.08em] text-[var(--pml-text-secondary)] uppercase">
          Unified Suite
        </span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left Module Rail */}
        <motion.div
          variants={fadeUpVariants}
          role="tablist"
          aria-label="ERP workspace modules"
          className="grid grid-cols-2 gap-1 border-b border-[var(--pml-border)] bg-[var(--pml-bg)]/60 p-3 md:col-span-4 md:grid-cols-1 md:border-r md:border-b-0 md:p-4"
        >
          {ERP_MODULES.map((mod) => {
            const Icon = mod.icon;
            const isSelected = mod.id === activeId;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(mod.id)}
                className={cn(
                  "flex min-h-[44px] items-center gap-2.5 rounded-[var(--pml-radius-sm)] px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200",
                  isSelected
                    ? "bg-[var(--pml-surface)] text-[var(--pml-text-primary)] ring-1 ring-[var(--pml-accent)]/60"
                    : "text-[var(--pml-text-secondary)] hover:bg-[var(--pml-surface)]/50 hover:text-[var(--pml-text-primary)]",
                )}
              >
                <Icon
                  size={16}
                  aria-hidden="true"
                  className={cn(
                    "shrink-0 transition-colors duration-200",
                    isSelected
                      ? "text-[var(--pml-accent)]"
                      : "text-[var(--pml-text-secondary)]",
                  )}
                />
                <span className="truncate">{mod.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Right Interconnected Module Canvas */}
        <div className="p-5 sm:p-6 md:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              variants={panelSwitchVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--pml-border)] pb-4">
                <div>
                  <span className="text-[11px] font-medium tracking-[0.12em] text-[var(--pml-accent)] uppercase">
                    Active Module
                  </span>
                  <h4 className="mt-1 font-[family-name:var(--pml-font-display)] text-lg font-medium text-[var(--pml-text-primary)]">
                    {activeModule.label}
                  </h4>
                </div>
                <span className="rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg)] px-2.5 py-1 text-xs text-[var(--pml-text-secondary)]">
                  Real-Time Insights
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[var(--pml-text-secondary)]">
                {activeModule.summary}
              </p>

              <div className="divide-y divide-[var(--pml-border)] rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg)]/80">
                {activeModule.rows.map((row) => (
                  <div
                    key={row.code}
                    className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-[family-name:var(--pml-font-display)] text-xs text-[var(--pml-text-secondary)] tabular-nums">
                        {row.code}
                      </span>
                      <span className="truncate font-medium text-[var(--pml-text-primary)]">
                        {row.area}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-[var(--pml-accent)]">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

/* ==========================================================================
   02 — LMS PLATFORM PREVIEW
   Learning environment preview with role-based learning paths, dynamic
   courses, and schematic analytics blocks without invented metrics.
   ========================================================================== */

const LMS_PATHS = [
  {
    id: "operations",
    role: "Operations Role",
    courses: [
      { title: "Workflow Foundations", format: "Interactive Module" },
      { title: "Process Governance", format: "Guided Path" },
      { title: "Operational Review", format: "Analytics Track" },
    ],
    bars: [72, 88, 64, 92],
  },
  {
    id: "engineering",
    role: "Engineering Role",
    courses: [
      { title: "Architecture Onboarding", format: "Interactive Module" },
      { title: "Security Protocols", format: "Guided Path" },
      { title: "Deployment Standards", format: "Analytics Track" },
    ],
    bars: [84, 76, 94, 80],
  },
  {
    id: "leadership",
    role: "Leadership Role",
    courses: [
      { title: "Strategic Alignment", format: "Interactive Module" },
      { title: "Cross-Team Enablement", format: "Guided Path" },
      { title: "Capability Analytics", format: "Analytics Track" },
    ],
    bars: [68, 90, 82, 86],
  },
] as const;

export function LmsWorkspacePreview() {
  const [roleId, setRoleId] = useState<(typeof LMS_PATHS)[number]["id"]>(
    "operations",
  );
  const prefersReducedMotion = useReducedMotion();
  const activePath = LMS_PATHS.find((p) => p.id === roleId) ?? LMS_PATHS[0];

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="overflow-hidden rounded-[var(--pml-radius-md)] border border-[var(--pml-border)] bg-[var(--pml-bg)]"
    >
      {/* Top Bar with Role Path Selector */}
      <motion.div
        variants={fadeUpVariants}
        className="flex flex-col gap-3 border-b border-[var(--pml-border)] bg-[var(--pml-surface)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <BookOpen
            size={16}
            aria-hidden="true"
            className="text-[var(--pml-accent)]"
          />
          <span className="font-[family-name:var(--pml-font-display)] text-sm font-medium text-[var(--pml-text-primary)]">
            Learning Environment
          </span>
        </div>

        <div
          role="tablist"
          aria-label="LMS role-based learning paths"
          className="flex flex-wrap gap-1.5"
        >
          {LMS_PATHS.map((path) => {
            const isSelected = path.id === roleId;
            return (
              <button
                key={path.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setRoleId(path.id)}
                className={cn(
                  "min-h-[40px] rounded-[var(--pml-radius-sm)] px-3 py-1.5 text-xs font-medium transition-colors duration-200 sm:min-h-[36px]",
                  isSelected
                    ? "bg-[var(--pml-accent)] text-[var(--pml-contrast-text)]"
                    : "border border-[var(--pml-border)] bg-[var(--pml-bg)] text-[var(--pml-text-secondary)] hover:text-[var(--pml-text-primary)]",
                )}
              >
                {path.role}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Course Structure + Analytics Overview */}
      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePath.id}
            variants={panelSwitchVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="grid grid-cols-1 gap-6 md:grid-cols-12"
          >
            {/* Dynamic Courses Column */}
            <div className="space-y-3 md:col-span-7">
              <span className="block text-[11px] font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
                Dynamic Courses — {activePath.role}
              </span>
              <div className="space-y-2.5">
                {activePath.courses.map((course, index) => (
                  <div
                    key={course.title}
                    className="flex items-center justify-between gap-3 rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)] px-4 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-[family-name:var(--pml-font-display)] text-xs font-medium text-[var(--pml-accent)] tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="truncate text-sm font-medium text-[var(--pml-text-primary)]">
                        {course.title}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs text-[var(--pml-text-secondary)]">
                      {course.format}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Schematic Analytics Panel */}
            <div className="flex flex-col justify-between rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-surface)]/50 p-4 md:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium tracking-[0.12em] text-[var(--pml-text-secondary)] uppercase">
                  Learning Analytics
                </span>
                <span className="h-2 w-2 rounded-full bg-[var(--pml-accent)]" />
              </div>

              <div
                aria-hidden="true"
                className="my-5 flex h-24 items-end gap-3 border-b border-[var(--pml-border)] pb-2"
              >
                {activePath.bars.map((height, idx) => (
                  <motion.div
                    key={idx}
                    initial={prefersReducedMotion ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.06,
                      ease: MOTION_EASE_OUT,
                    }}
                    style={{
                      height: `${height}%`,
                      transformOrigin: "bottom",
                    }}
                    className={cn(
                      "flex-1 rounded-t-[2px]",
                      idx === activePath.bars.length - 1
                        ? "bg-[var(--pml-accent)]"
                        : "bg-[var(--pml-border)]",
                    )}
                  />
                ))}
              </div>

              <p className="text-xs leading-relaxed text-[var(--pml-text-secondary)]">
                Role-tailored curriculum sequencing with integrated assessment
                visibility.
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ==========================================================================
   03 — HOSTING SERVICES INFRASTRUCTURE PREVIEW
   Clean multi-layer server & connected infrastructure control representation.
   ========================================================================== */

const INFRA_LAYERS = [
  {
    id: "edge",
    label: "Edge & Network Routing",
    detail: "Global Traffic Distribution",
    state: "Balanced",
    icon: Network,
  },
  {
    id: "compute",
    label: "Scalable Compute Nodes",
    detail: "Elastic Resource Allocation",
    state: "Managed",
    icon: Server,
  },
  {
    id: "security",
    label: "Enterprise Security Layer",
    detail: "Isolated Access & Encryption",
    state: "Protected",
    icon: ShieldCheck,
  },
  {
    id: "storage",
    label: "Managed Data Layer",
    detail: "Automated Redundancy",
    state: "Active",
    icon: Database,
  },
] as const;

export function HostingInfrastructurePreview() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="overflow-hidden rounded-[var(--pml-radius-md)] border border-[var(--pml-border)] bg-[var(--pml-bg-secondary)]"
    >
      {/* Infrastructure Control Header */}
      <motion.div
        variants={fadeUpVariants}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--pml-border)] bg-[var(--pml-surface)] px-5 py-3.5 sm:px-6"
      >
        <div className="flex items-center gap-3">
          <Lock
            size={15}
            aria-hidden="true"
            className="text-[var(--pml-accent)]"
          />
          <span className="font-[family-name:var(--pml-font-display)] text-sm font-medium text-[var(--pml-text-primary)]">
            Managed Infrastructure Control
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--pml-text-secondary)]">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[var(--pml-accent)]"
          />
          <span>Enterprise-Grade Security &amp; Scalable Resources</span>
        </div>
      </motion.div>

      {/* Connected Infrastructure Layers */}
      <div className="relative p-5 sm:p-8">
        {/* Horizontal SVG connection bus on desktop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 24"
          preserveAspectRatio="none"
          className="mb-3 hidden h-6 w-full lg:block"
        >
          <motion.line
            x1="112"
            y1="12"
            x2="788"
            y2="12"
            stroke="#33332F"
            strokeWidth="1.5"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.75, ease: MOTION_EASE_OUT }}
          />
          <motion.line
            x1="112"
            y1="12"
            x2="450"
            y2="12"
            stroke="#C3E64B"
            strokeWidth="1.5"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, delay: 0.15, ease: MOTION_EASE_OUT }}
          />
          {[112, 337, 562, 788].map((cx) => (
            <circle key={cx} cx={cx} cy="12" r="4" fill="#C3E64B" />
          ))}
        </svg>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {INFRA_LAYERS.map((layer, index) => {
            const Icon = layer.icon;
            return (
              <motion.div
                key={layer.id}
                variants={fadeUpVariants}
                className="flex flex-col justify-between rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-bg)] p-5 transition-colors duration-200 hover:border-[var(--pml-text-secondary)]/50"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--pml-radius-sm)] border border-[var(--pml-border)] bg-[var(--pml-surface)] text-[var(--pml-accent)]">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span className="font-[family-name:var(--pml-font-display)] text-xs text-[var(--pml-text-secondary)] tabular-nums">
                      L0{index + 1}
                    </span>
                  </div>

                  <h4 className="font-[family-name:var(--pml-font-display)] text-base font-medium text-[var(--pml-text-primary)]">
                    {layer.label}
                  </h4>
                  <p className="mt-1.5 text-sm text-[var(--pml-text-secondary)]">
                    {layer.detail}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--pml-border)] pt-3 text-xs">
                  <span className="text-[var(--pml-text-secondary)]">
                    Status
                  </span>
                  <span className="font-medium text-[var(--pml-accent)]">
                    {layer.state}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
