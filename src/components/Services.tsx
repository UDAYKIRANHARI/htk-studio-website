"use client";

import { useState } from "react";
import { siteConfig, type ServiceItem } from "@/config/site";
import {
  ArrowRightIcon,
  CheckIcon,
  GlobeIcon,
  MapPinIcon,
  MegaphoneIcon,
  SearchIcon,
} from "./Icons";

function ServiceIcon({ name, active }: { name: ServiceItem["icon"]; active: boolean }) {
  const cls = `h-5 w-5 ${active ? "text-[var(--band-muted)]" : "text-[var(--accent-bright)]"}`;
  switch (name) {
    case "globe":
      return <GlobeIcon className={cls} />;
    case "search":
      return <SearchIcon className={cls} />;
    case "megaphone":
      return <MegaphoneIcon className={cls} />;
    case "map-pin":
      return <MapPinIcon className={cls} />;
  }
}

export function Services() {
  const [selectedId, setSelectedId] = useState<string>(siteConfig.services[0].id);
  const selected =
    siteConfig.services.find((s) => s.id === selectedId) ?? siteConfig.services[0];

  return (
    <section
      id="services"
      className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Core Services
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Pick a service to see what&apos;s included
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--foreground-muted)]">
            Simple, clear deliverables — no bloated retainers or mystery fees.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Selector List */}
          <div
            role="tablist"
            aria-label="HTK Studios core services"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {siteConfig.services.map((service) => {
              const active = service.id === selected.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(service.id)}
                  className={`flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all ${
                    active
                      ? "border-[var(--accent-bright)] bg-[var(--band-bg)] text-[var(--band-fg)] shadow-sm"
                      : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground)] hover:border-[var(--accent-bright)]"
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                      active
                        ? "border-[#2e9491] bg-[#156663]/40"
                        : "border-[var(--border)] bg-[var(--surface)]"
                    }`}
                  >
                    <ServiceIcon name={service.icon} active={active} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-[var(--font-display)] text-sm font-bold sm:text-base">
                      {service.title}
                    </p>
                    <p
                      className={`mt-0.5 text-xs ${
                        active ? "text-[var(--band-muted)]" : "text-[var(--foreground-muted)]"
                      }`}
                    >
                      {service.pricingModel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Focused Detail Card */}
          <div
            role="tabpanel"
            className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--accent-soft)]/35 px-3 py-1 text-xs font-semibold text-[var(--foreground)] dark:bg-[var(--accent-soft)]/50">
                  {selected.pricingModel}
                </span>
              </div>
              <h3 className="mt-4 font-[var(--font-display)] text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
                {selected.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-muted)] sm:text-base">
                {selected.summary}
              </p>

              <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]">
                What&apos;s included
              </p>
              <ul className="mt-3 space-y-2.5">
                {selected.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--foreground)]"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-bright)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
              <a
                href="#contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-hover)]"
              >
                Get Started with This
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href="#calculator"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent-bright)]"
              >
                Try the Example Calculator
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
