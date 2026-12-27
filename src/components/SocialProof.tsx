"use client";

import { useState } from "react";
import { formatINR, siteConfig, type MetricPanelId } from "@/config/site";
import { ArrowRightIcon, CheckIcon, ChevronDownIcon, CloseIcon } from "./Icons";

const sampleJobValues = [1000, 2500, 5000, 10000];

export function SocialProof() {
  const [activePanel, setActivePanel] = useState<MetricPanelId | null>(null);
  const [selectedStepIdx, setSelectedStepIdx] = useState(0);
  const [sampleJob, setSampleJob] = useState(2500);

  function togglePanel(id: MetricPanelId) {
    setActivePanel((prev) => (prev === id ? null : id));
  }

  const activeStep = siteConfig.workflowSteps[selectedStepIdx];

  return (
    <section
      id="highlights"
      className="border-b border-[var(--border)] bg-[var(--background)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              At a Glance
            </p>
            <h2 className="mt-1 font-[var(--font-display)] text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
              Tap any card to explore how we work
            </h2>
          </div>
          <p className="text-xs text-[var(--foreground-muted)]">
            Simple, transparent, and interactive
          </p>
        </div>

        {/* 4 Interactive Metric Boxes */}
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {siteConfig.metrics.map((metric) => {
            const isOpen = activePanel === metric.id;
            return (
              <button
                key={metric.id}
                type="button"
                onClick={() => togglePanel(metric.id)}
                aria-expanded={isOpen}
                aria-controls={`metric-panel-${metric.id}`}
                className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-200 ${
                  isOpen
                    ? "border-[var(--accent-bright)] bg-[var(--band-bg)] text-[var(--band-fg)] shadow-md"
                    : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground)] hover:-translate-y-0.5 hover:border-[var(--accent-bright)]"
                }`}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <span className="font-[var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
                    {metric.value}
                  </span>
                  <ChevronDownIcon
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-[var(--band-muted)]"
                        : "text-[var(--accent-bright)] group-hover:translate-y-0.5"
                    }`}
                  />
                </div>
                <div className="mt-2">
                  <p
                    className={`text-xs leading-snug sm:text-sm ${
                      isOpen ? "text-[#d9e5e7]" : "text-[var(--foreground-muted)]"
                    }`}
                  >
                    {metric.label}
                  </p>
                  <p
                    className={`mt-2 text-[11px] font-semibold ${
                      isOpen ? "text-[var(--band-muted)]" : "text-[var(--accent)]"
                    }`}
                  >
                    {isOpen ? "Tap to close" : metric.hint}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Expandable Detail Panel */}
        {activePanel && (
          <div
            id={`metric-panel-${activePanel}`}
            role="region"
            aria-label="Expanded details"
            className="mt-5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-5 shadow-sm sm:p-7"
          >
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-[var(--border)] pb-3.5">
              <p className="font-[var(--font-display)] text-base font-bold text-[var(--foreground)] sm:text-lg">
                {activePanel === "steps" && "The 6-Step HTK Studios Lifecycle"}
                {activePanel === "ownership" && "100% Client-Owned Ad Accounts"}
                {activePanel === "tiers" && "Example Commission Rates by Lead Channel"}
                {activePanel === "commission" &&
                  "Quick % Commission Example (INR ₹) — illustrative only"}
              </p>
              <button
                type="button"
                onClick={() => setActivePanel(null)}
                aria-label="Close panel"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--foreground-muted)] transition-colors hover:border-[var(--accent-bright)] hover:text-[var(--foreground)]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {activePanel === "steps" && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {siteConfig.workflowSteps.map((step, idx) => {
                    const selected = idx === selectedStepIdx;
                    return (
                      <button
                        key={step.phase}
                        type="button"
                        onClick={() => setSelectedStepIdx(idx)}
                        aria-pressed={selected}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                          selected
                            ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent-bright)]"
                        }`}
                      >
                        {step.phase}. {step.title}
                      </button>
                    );
                  })}
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Step {activeStep.phase} of 06
                  </p>
                  <h3 className="mt-1 font-[var(--font-display)] text-xl font-bold text-[var(--foreground)]">
                    {activeStep.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-muted)]">
                    {activeStep.summary}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--foreground)]">
                    <CheckIcon className="h-4 w-4 text-[var(--accent-bright)]" />
                    Outcome: {activeStep.outcome}
                  </p>
                </div>
              </div>
            )}

            {activePanel === "ownership" && (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {siteConfig.groundRules.map((rule) => (
                  <div
                    key={rule.title}
                    className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--foreground)]">
                        {rule.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--foreground-muted)]">
                        {rule.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activePanel === "tiers" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {siteConfig.leadTiers.map((tier) => (
                    <div
                      key={tier.id}
                      className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                            {tier.label.split("·")[0].trim()}
                          </span>
                          <span className="rounded-full bg-[var(--primary)] px-2.5 py-0.5 font-mono text-xs font-bold text-[var(--primary-foreground)]">
                            {tier.commissionPct}%
                          </span>
                        </div>
                        <h3 className="mt-2 font-[var(--font-display)] text-base font-bold text-[var(--foreground)]">
                          {tier.label.split("·")[1]?.trim()}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                          {tier.channel}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)]">
                          {tier.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[var(--foreground-muted)]">
                  These percentages are examples to show the maths. Your actual
                  percentage is agreed with your business upfront, in writing —
                  and no spam or fake leads are ever billed.
                </p>
                <a
                  href="#calculator"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  Open the illustrative commission calculator
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            )}

            {activePanel === "commission" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[var(--foreground-muted)]">
                    Pick a sample job value:
                  </span>
                  {sampleJobValues.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSampleJob(val)}
                      aria-pressed={sampleJob === val}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                        sampleJob === val
                          ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent-bright)]"
                      }`}
                    >
                      {formatINR(val)}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  {siteConfig.leadTiers.map((tier) => {
                    const fee = Math.round(sampleJob * (tier.commissionPct / 100));
                    const kept = sampleJob - fee;
                    return (
                      <div
                        key={tier.id}
                        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
                      >
                        <p className="text-xs font-semibold text-[var(--accent)]">
                          {tier.label.split("·")[1]?.trim()} · {tier.commissionPct}%
                        </p>
                        <p className="mt-2 font-mono text-xl font-bold text-[var(--foreground)]">
                          {formatINR(fee)}
                          <span className="ml-1 font-sans text-xs font-normal text-[var(--foreground-muted)]">
                            fee
                          </span>
                        </p>
                        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                          You keep{" "}
                          <strong className="text-[var(--foreground)]">
                            {formatINR(kept)}
                          </strong>{" "}
                          ({100 - tier.commissionPct}%)
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
