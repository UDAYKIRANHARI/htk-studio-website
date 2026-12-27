"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import {
  ArrowRightIcon,
  CheckIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "./Icons";

interface ContactSectionProps {
  prefilledEstimate: string;
}

export function ContactSection({ prefilledEstimate }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Full Setup (Website + Ads + GBP)");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (prefilledEstimate) {
      setMessage(prefilledEstimate);
      setSubmitted(false);
    }
  }, [prefilledEstimate]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !business.trim()) {
      setError("Please fill in your name, business name, and phone or WhatsApp number.");
      return;
    }
    setError("");
    setSending(true);
    try {
      // Netlify Forms: static detection form lives in public/forms.html.
      const body = new URLSearchParams({
        "form-name": "contact",
        name,
        business,
        phone,
        service,
        message,
      });
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Form submit failed: ${res.status}`);
      setSubmitted(true);
    } catch {
      setError(
        "We couldn't send the form just now. Please use the Direct WhatsApp button below — it sends the same details instantly.",
      );
    } finally {
      setSending(false);
    }
  }

  const composedWhatsApp = buildWhatsAppUrl(
    `Hi HTK Studios! I'm ${name || "interested"} from ${business || "my business"} (${phone || "no phone yet"}). Interested in: ${service}.${message ? `\n\n${message}` : ""}`,
  );

  return (
    <section
      id="contact"
      className="border-b border-[var(--border)] bg-[var(--background)] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Start a Project
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Let&apos;s build your lead engine
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--foreground-muted)]">
            Tell us about your business and service area. We&apos;ll reply with a
            clear 1-page scope with terms agreed upfront — no fixed rate card, no surprises.
          </p>

          <div className="mt-8 space-y-4">
            <div className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#e4e4e3] p-6 shadow-sm">
              <div className="relative mx-auto aspect-square max-w-[260px]">
                <Image
                  src="/images/logo.png"
                  alt="HTK Studios logo"
                  fill
                  sizes="260px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2 text-xs text-[var(--foreground-muted)]">
                <MapPinIcon className="h-4 w-4 text-[var(--accent-bright)]" />
                <span>{siteConfig.contact.location}</span>
              </div>

              {/* Icon-only redirect logos (no number or email displayed) */}
              <div className="flex items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message HTK Studios on WhatsApp"
                  title="WhatsApp"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-bright)] bg-[var(--accent)] text-white shadow-sm transition-transform hover:scale-105"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  aria-label="Email HTK Studios"
                  title="Email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--foreground)] shadow-sm transition-all hover:scale-105 hover:border-[var(--accent-bright)] hover:text-[var(--accent)]"
                >
                  <MailIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-8">
            {submitted ? (
              <div role="status" className="space-y-4 py-6 text-center">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                  <CheckIcon className="h-6 w-6" />
                </span>
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                  Thanks, {name} — brief sent!
                </h3>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--foreground-muted)]">
                  Your inquiry for <strong>{business}</strong> ({service}) has
                  been sent to us. For a faster reply, you can also send the
                  same brief on WhatsApp below.
                </p>
                <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
                  <a
                    href={composedWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-white hover:opacity-90"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Send Brief on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-[var(--border-strong)] px-5 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--surface)]"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-4"
                noValidate
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden" aria-hidden="true">
                  <label>
                    Don&apos;t fill this out: <input name="bot-field" />
                  </label>
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rohan Mehta"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]"
                    >
                      Business Name *
                    </label>
                    <input
                      id="contact-business"
                      name="business"
                      type="text"
                      required
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="e.g. Sunrise Dental"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]"
                    >
                      Primary Goal
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)]"
                    >
                      <option>Full Setup (Website + Ads + GBP)</option>
                      <option>Website / Landing Page Only</option>
                      <option>Google Ads Management</option>
                      <option>Meta (Facebook/Instagram) Ads</option>
                      <option>Google Business Profile / Multi-Branch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]"
                  >
                    Service Area, Goals &amp; Estimate Notes
                  </label>
                  <textarea
                    id="contact-message"
                      name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your city/service area and what kind of leads you want more of..."
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-400/60 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:text-red-300"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-hover)]"
                  >
                    {sending ? "Sending…" : "Request Free Discovery Scope"}
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                  <a
                    href={composedWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent-bright)]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[var(--accent-bright)]" />
                    Direct WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
