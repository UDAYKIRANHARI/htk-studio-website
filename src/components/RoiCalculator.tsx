"use client";

import { useMemo, useState } from "react";
import { formatINR, siteConfig, type LeadTier } from "@/config/site";
import { ArrowRightIcon, CheckIcon } from "./Icons";

interface RoiCalculatorProps {
  onSendEstimate: (summary: string) => void;
}

export function RoiCalculator({ onSendEstimate }: RoiCalculatorProps) {
  const [selectedIds, setSelectedIds] = useState<LeadTier["id"][]>([
    "meta",
    "web",
    "google",
  ]);
  const [monthlyLeads, setMonthlyLeads] = useState(60);
  const [multiplier, setMultiplier] = useState(1);
  const [avgJobValue, setAvgJobValue] = useState(2500);
  const [closeRate, setCloseRate] = useState(25);

  function toggleTier(id: LeadTier["id"]) {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  }

  const calc = useMemo(() => {
    const activeTiers = siteConfig.leadTiers.filter((t) =>
      selectedIds.includes(t.id),
    );
    const totalShare = activeTiers.reduce((sum, t) => sum + t.defaultShare, 0);

    const breakdown = activeTiers.map((tier) => {
      const normalizedShare = tier.defaultShare / totalShare;
      const leads = Math.round(monthlyLeads * normalizedShare);
      const effectivePct = Number((tier.commissionPct * multiplier).toFixed(1));
      const bookedJobs = (leads * closeRate) / 100;
      const revenue = Math.round(bookedJobs * avgJobValue);
      const cost = Math.round(revenue * (effectivePct / 100));
      return {
        ...tier,
        leads,
        effectivePct,
        revenue,
        cost,
      };
    });

    const sumLeads = breakdown.reduce((s, b) => s + b.leads, 0);
    if (breakdown.length > 0 && sumLeads !== monthlyLeads) {
      const last = breakdown[breakdown.length - 1];
      last.leads += monthlyLeads - sumLeads;
      last.revenue = Math.round(((last.leads * closeRate) / 100) * avgJobValue);
      last.cost = Math.round(last.revenue * (last.effectivePct / 100));
    }

    const totalRevenue = breakdown.reduce((s, b) => s + b.revenue, 0);
    const totalCommission = breakdown.reduce((s, b) => s + b.cost, 0);
    const netKept = totalRevenue - totalCommission;
    const blendedPct =
      totalRevenue > 0 ? (totalCommission / totalRevenue) * 100 : 0;
    const avgPerLead = monthlyLeads > 0 ? totalCommission / monthlyLeads : 0;
    const estCustomers = Math.max(1, Math.round((monthlyLeads * closeRate) / 100));

    return {
      breakdown,
      totalCommission,
      totalRevenue,
      netKept,
      blendedPct,
      avgPerLead,
      estCustomers,
    };
  }, [selectedIds, monthlyLeads, multiplier, avgJobValue, closeRate]);

  function handleSend() {
    const channelSummary = calc.breakdown
      .map((b) => `${b.label} (${b.leads} leads @ ${b.effectivePct}%)`)
      .join(", ");
    const summary = `ROI Estimate: ${monthlyLeads} qualified leads/mo (~${calc.estCustomers} booked jobs at ${closeRate}% close rate, avg ${formatINR(avgJobValue)}). Est. revenue: ${formatINR(calc.totalRevenue)}/mo. Example commission at ${calc.blendedPct.toFixed(1)}% avg (final % agreed upfront): ${formatINR(calc.totalCommission)}/mo. You keep: ${formatINR(calc.netKept)}/mo. Channels: ${channelSummary}.`;
    onSendEstimate(summary);
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="calculator"
      className="border-b border-[var(--border)] bg-[var(--background)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Interactive Commission Calculator — Illustrative Example
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Estimate your percentage commission &amp; net revenue
          </h2>
          <p className="mt-3 text-base text-[var(--foreground-muted)]">
            This calculator uses example percentages by channel — Meta Ads
            (10%), Website / WhatsApp (15%), Google Search (20%) — only to
            illustrate the maths. Your actual percentage is agreed with your
            business upfront, in writing, before any work starts. Pick your
            channels, enter your average job value in ₹, and preview what you keep.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-6 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]">
                1. Active Lead Channels (example % commission)
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {siteConfig.leadTiers.map((tier) => {
                  const active = selectedIds.includes(tier.id);
                  const effectivePct = Number(
                    (tier.commissionPct * multiplier).toFixed(1),
                  );
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => toggleTier(tier.id)}
                      aria-pressed={active}
                      className={`flex flex-col rounded-lg border p-3.5 text-left transition-colors ${
                        active
                          ? "border-[var(--accent-bright)] bg-[var(--accent-soft)]/25 dark:bg-[var(--accent-soft)]/35"
                          : "border-[var(--border)] bg-[var(--surface)] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--foreground)]">
                          {tier.label.split("·")[0].trim()}
                        </span>
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
                            active
                              ? "bg-[var(--accent-bright)] text-[#081e2b]"
                              : "border border-[var(--border-strong)]"
                          }`}
                        >
                          {active && <CheckIcon className="h-3 w-3" />}
                        </span>
                      </div>
                      <span className="mt-1 text-xs font-medium text-[var(--foreground)]">
                        {tier.label.split("·")[1]?.trim()}
                      </span>
                      <span className="mt-1 font-mono text-xs font-semibold text-[var(--accent)]">
                        {effectivePct}% example commission
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="calc-multiplier"
                  className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]"
                >
                  2. Example Rate Scale (10% / 15% / 20% × {multiplier})
                </label>
                <span className="font-mono text-xs font-bold text-[var(--accent)]">
                  {Number((10 * multiplier).toFixed(1))}% /{" "}
                  {Number((15 * multiplier).toFixed(1))}% /{" "}
                  {Number((20 * multiplier).toFixed(1))}%
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {siteConfig.multiplierPresets.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setMultiplier(preset.value)}
                    aria-pressed={multiplier === preset.value}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      multiplier === preset.value
                        ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent-bright)]"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
                <div className="flex items-center gap-1.5">
                  <input
                    id="calc-multiplier"
                    type="number"
                    min={0.25}
                    max={2.5}
                    step={0.05}
                    value={multiplier}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      if (!Number.isNaN(next) && next >= 0.25 && next <= 2.5) {
                        setMultiplier(next);
                      }
                    }}
                    aria-label="Custom percentage scale multiplier"
                    className="h-8 w-16 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2 font-mono text-xs font-semibold text-[var(--foreground)]"
                  />
                  <span className="text-xs text-[var(--foreground-muted)]">custom</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <label
                    htmlFor="calc-leads"
                    className="uppercase tracking-wider text-[var(--foreground-muted)]"
                  >
                    Qualified Leads / Mo
                  </label>
                  <span className="font-mono text-sm text-[var(--foreground)]">
                    {monthlyLeads}
                  </span>
                </div>
                <input
                  id="calc-leads"
                  type="range"
                  min={10}
                  max={250}
                  step={5}
                  value={monthlyLeads}
                  onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[var(--accent-bright)]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[var(--foreground-muted)]">
                  <span>10</span>
                  <span>250</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <label
                    htmlFor="calc-close"
                    className="uppercase tracking-wider text-[var(--foreground-muted)]"
                  >
                    Est. Close Rate
                  </label>
                  <span className="font-mono text-sm text-[var(--foreground)]">
                    {closeRate}%
                  </span>
                </div>
                <input
                  id="calc-close"
                  type="range"
                  min={5}
                  max={60}
                  step={5}
                  value={closeRate}
                  onChange={(e) => setCloseRate(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[var(--accent-bright)]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[var(--foreground-muted)]">
                  <span>5%</span>
                  <span>60%</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold">
                <label
                  htmlFor="calc-job-value"
                  className="uppercase tracking-wider text-[var(--foreground-muted)]"
                >
                  Your Average Customer Value (₹)
                </label>
                <span className="font-mono text-sm text-[var(--foreground)]">
                  {formatINR(avgJobValue)}
                </span>
              </div>
              <input
                id="calc-job-value"
                type="range"
                min={500}
                max={25000}
                step={500}
                value={avgJobValue}
                onChange={(e) => setAvgJobValue(Number(e.target.value))}
                className="mt-2.5 w-full accent-[var(--accent-bright)]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[var(--foreground-muted)]">
                <span>₹500</span>
                <span>₹25,000</span>
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--band-bg)] p-6 text-[var(--band-fg)] lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--band-muted)]">
                Estimated Monthly Summary
              </p>

              <div className="mt-4 rounded-lg border border-[#1b4f69] bg-[#0b293a] p-4">
                <p className="text-xs text-[#cfe0e3]">
                  Example commission ({calc.blendedPct.toFixed(1)}% blended)
                </p>
                <p className="mt-1 font-[var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                  {formatINR(calc.totalCommission)}
                  <span className="text-sm font-normal text-[#a7d8d6]"> / mo</span>
                </p>
                <p className="mt-1 text-xs text-[#a7d8d6]">
                  ~{formatINR(Math.round(calc.avgPerLead))} per lead equivalent ·
                  Setup quoted separately, agreed upfront
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[#1b4f69] bg-[#0b293a]/70 p-3.5">
                  <p className="text-[11px] text-[#cfe0e3]">Est. Gross Revenue</p>
                  <p className="mt-1 font-[var(--font-display)] text-lg font-bold text-white">
                    {formatINR(calc.totalRevenue)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#b9d3d6]">
                    ~{calc.estCustomers} booked jobs
                  </p>
                </div>
                <div className="rounded-lg border border-[#1b4f69] bg-[#0b293a]/70 p-3.5">
                  <p className="text-[11px] text-[#cfe0e3]">You Keep (Net)</p>
                  <p className="mt-1 font-[var(--font-display)] text-lg font-bold text-[#a7d8d6]">
                    {formatINR(calc.netKept)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#b9d3d6]">
                    {(100 - calc.blendedPct).toFixed(1)}% of revenue
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#a7d8d6]">
                  Channel Breakdown
                </p>
                {calc.breakdown.map((item) => {
                  const pct =
                    calc.totalCommission > 0
                      ? Math.round((item.cost / calc.totalCommission) * 100)
                      : 0;
                  return (
                    <div key={item.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#e6f0f1]">
                          {item.label.split("·")[1]?.trim()} ({item.effectivePct}%)
                        </span>
                        <span className="font-mono font-semibold text-[#a7d8d6]">
                          {formatINR(item.cost)}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0b293a]">
                        <div
                          className="h-full rounded-full bg-[#2e9491] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <button
                type="button"
                onClick={handleSend}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#a7d8d6] px-4 text-sm font-bold text-[#0e3449] transition-colors hover:bg-[#c5e6e5]"
              >
                Send This Estimate to Quote Form
                <ArrowRightIcon className="h-4 w-4" />
              </button>
              <p className="text-center text-[11px] text-[#b9d3d6]">
                Client funds Google/Meta ad spend directly inside their own ad account.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
