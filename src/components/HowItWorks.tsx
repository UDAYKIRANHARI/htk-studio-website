"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { ArrowRightIcon, CheckIcon } from "./Icons";

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const steps = siteConfig.workflowSteps;
  const current = steps[activeIndex];
  const progressPct = Math.round(((activeIndex + 1) / steps.length) * 100);

  return (
    <section
      id="process"
      className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Interactive 6-Step Process
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              From zero online presence to steady monthly leads
            </h2>
          </div>
          <p className="text-sm font-mono font-semibold text-[var(--accent)]">
            Step {current.phase} / 0{steps.length}
          </p>
        </div>

        {/* Interactive Progress Bar */}
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
          <div
            className="h-full rounded-full bg-[var(--accent-bright)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Step Selector Pills */}
        <div
          role="tablist"
          aria-label="Project workflow steps"
          className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {steps.map((step, idx) => {
            const isSelected = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <button
                key={step.phase}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col rounded-lg border px-3 py-3 text-left transition-all ${
                  isSelected
                    ? "border-[var(--accent-bright)] bg-[var(--band-bg)] text-[var(--band-fg)] shadow-sm"
                    : isPast
                      ? "border-[var(--accent-bright)]/50 bg-[var(--surface-elevated)] text-[var(--foreground)]"
                      : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground-muted)] hover:border-[var(--accent-bright)] hover:text-[var(--foreground)]"
                }`}
              >
                <span
                  className={`font-[var(--font-display)] text-xs font-bold ${
                    isSelected
                      ? "text-[var(--band-muted)]"
                      : "text-[var(--accent-bright)]"
                  }`}
                >
                  {step.phase}
                </span>
                <span className="mt-1 text-xs font-semibold leading-snug">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Focused Active Step Detail Card */}
        <div
          role="tabpanel"
          className="mt-5 flex flex-col justify-between gap-6 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6 sm:p-8 md:flex-row md:items-center"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)]/35 px-3 py-1 text-xs font-semibold text-[var(--foreground)] dark:bg-[var(--accent-soft)]/50">
              Phase {Number(current.phase)} · {current.phase}
            </span>
            <h3 className="mt-3 font-[var(--font-display)] text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--foreground-muted)] sm:text-base">
              {current.summary}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
              <CheckIcon className="h-4 w-4 text-[var(--accent-bright)]" />
              Outcome:{" "}
              <span className="font-normal text-[var(--foreground-muted)]">
                {current.outcome}
              </span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="inline-flex h-11 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent-bright)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            {activeIndex < steps.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((i) => Math.min(steps.length - 1, i + 1))
                }
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-hover)]"
              >
                Next Step
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            ) : (
              <a
                href="#contact"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Start Phase 01
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
