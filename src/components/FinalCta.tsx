import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

export function FinalCta() {
  return (
    <section className="bg-[var(--band-bg)] py-16 text-[var(--band-fg)] sm:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--band-muted)]">
          {siteConfig.tagline}
        </p>
        <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Ready to stop losing local customers to competitors?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#cfe0e3]">
          Start with a clear 1-page scope: fixed setup fee for your website &amp;
          tracking, your own ad accounts, and transparent pay-per-qualified-lead
          growth.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#a7d8d6] px-6 text-sm font-bold text-[#0e3449] transition-colors hover:bg-[#c5e6e5] sm:w-auto"
          >
            Request My Launch Plan
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#2e9491] bg-[#156663]/40 px-6 text-sm font-semibold text-white transition-colors hover:bg-[#156663]/70 sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp HTK Studio
          </a>
        </div>
      </div>
    </section>
  );
}
