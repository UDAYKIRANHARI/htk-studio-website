import Image from "next/image";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { MailIcon, WhatsAppIcon } from "./Icons";

const brandSwatches = [
  { name: "Pale Gray", hex: "#E4E4E3" },
  { name: "Deep Blue", hex: "#0E3449" },
  { name: "Dark Cyan", hex: "#156663" },
  { name: "Soft Cyan", hex: "#A7D8D6" },
  { name: "Rich Cyan", hex: "#2E9491" },
  { name: "Ocean Cyan", hex: "#0E4F63" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--surface)] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#e4e4e3] p-0.5">
                <Image
                  src="/images/logo-mark.png"
                  alt="HTK Studios mark"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain scale-125"
                />
              </span>
              <span className="font-[var(--font-display)] text-lg font-bold text-[var(--foreground)]">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-[var(--accent)]">
              {siteConfig.tagline}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--foreground-muted)]">
              Helping small businesses and startups get online and generate
              qualified local leads with transparent pay-per-lead growth.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:flex sm:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
                Navigate
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[var(--foreground-muted)]">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-[var(--foreground)]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
                Connect
              </p>
              <p className="mt-3 text-xs text-[var(--foreground-muted)]">
                {siteConfig.contact.location}
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message HTK Studios on WhatsApp"
                  title="WhatsApp"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-bright)] bg-[var(--accent)] text-white transition-transform hover:scale-105"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  aria-label="Email HTK Studios"
                  title="Email"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--foreground)] transition-all hover:scale-105 hover:border-[var(--accent-bright)] hover:text-[var(--accent)]"
                >
                  <MailIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--foreground-muted)]">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5" aria-label="HTK Studios brand palette">
            {brandSwatches.map((swatch) => (
              <span
                key={swatch.hex}
                title={`${swatch.name} (${swatch.hex})`}
                className="h-3.5 w-3.5 rounded-full border border-[var(--border-strong)]"
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
