import Image from "next/image";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "./Icons";

export function Hero() {
  return (
    <section
      id="top"
      className="htk-grid-bg relative overflow-hidden border-b border-[var(--border)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--accent)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-bright)]" aria-hidden="true" />
            {siteConfig.tagline}
          </div>

          <h1 className="mt-6 font-[var(--font-display)] text-4xl font-bold leading-[1.08] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
            Get your local business online and turn searches into{" "}
            <span className="text-[var(--accent-bright)]">real leads.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--foreground-muted)] sm:text-lg">
            Mobile-first websites, Google &amp; Meta Ads, and Google Business Profile
            setups built for small businesses and startups — with terms agreed
            upfront and no spam or fake leads ever billed.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-hover)]"
            >
              Launch My Presence
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#calculator"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-6 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent-bright)] hover:text-[var(--accent)]"
            >
              Estimate Lead Cost (₹)
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[var(--foreground-muted)] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="h-4 w-4 text-[var(--accent-bright)]" />
              Client-owned ad accounts
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="h-4 w-4 text-[var(--accent-bright)]" />
              No spam billed as leads
            </span>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] hover:underline"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0e3449] shadow-lg">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/images/brand-image.webp"
                alt="HTK Studios workspace and glowing logo wall"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e3449]/90 via-[#0e3449]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-[#f0f5f5]">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#a7d8d6]">
                  HTK Studios System
                </p>
                <p className="mt-1 font-[var(--font-display)] text-lg font-semibold leading-snug">
                  Website + Google Ads + Meta Ads + Local SEO
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#1b4f69] border-t border-[#1b4f69] bg-[#0e3449] text-center">
              <a
                href="#calculator"
                className="px-3 py-3.5 transition-colors hover:bg-[#156663]/40"
              >
                <p className="font-[var(--font-display)] text-sm font-bold text-[#a7d8d6]">
                  Meta Ads
                </p>
                <p className="mt-0.5 text-[11px] text-[#d9e5e7]">Example in calculator</p>
              </a>
              <a
                href="#calculator"
                className="px-3 py-3.5 transition-colors hover:bg-[#156663]/40"
              >
                <p className="font-[var(--font-display)] text-sm font-bold text-[#a7d8d6]">
                  Web · WhatsApp
                </p>
                <p className="mt-0.5 text-[11px] text-[#d9e5e7]">Example in calculator</p>
              </a>
              <a
                href="#calculator"
                className="px-3 py-3.5 transition-colors hover:bg-[#156663]/40"
              >
                <p className="font-[var(--font-display)] text-sm font-bold text-[#a7d8d6]">
                  Google Search
                </p>
                <p className="mt-0.5 text-[11px] text-[#d9e5e7]">Example in calculator</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
