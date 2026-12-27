export type MetricPanelId = "steps" | "ownership" | "tiers" | "commission";

export interface MetricItem {
  id: MetricPanelId;
  value: string;
  label: string;
  hint: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  pricingModel: string;
  deliverables: string[];
  icon: "globe" | "search" | "megaphone" | "map-pin";
}

export interface LeadTier {
  id: "meta" | "web" | "google";
  label: string;
  channel: string;
  commissionPct: number;
  description: string;
  defaultEnabled: boolean;
  defaultShare: number;
}

export interface WorkflowStep {
  phase: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for HTK Studio branding, contact info, and pricing.
 * Update placeholder phone/WhatsApp/email values here before publishing.
 */
export const siteConfig = {
  name: "HTK Studio",
  tagline: "Built to be found. Wired to bring leads.",
  legacyTagline: "Turning products into presence",
  description:
    "HTK Studio helps local small businesses and startups build a strong online presence and generate qualified leads through mobile-first websites, Google & Meta Ads, and Local SEO.",
  contact: {
    phoneDisplay: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsappNumber: "919876543210",
    whatsappDefaultText:
      "Hi HTK Studio! I want to get my business online and generate qualified leads.",
    email: "hello@htkstudio.in",
    location: "India · Serving Local Businesses & Startups",
  },
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Highlights", href: "#highlights" },
    { label: "Process", href: "#process" },
    { label: "Calculator", href: "#calculator" },
    { label: "FAQ", href: "#faq" },
  ],
  metrics: [
    {
      id: "steps",
      value: "6-Step",
      label: "Repeatable launch-to-growth lifecycle",
      hint: "Tap to view all 6 steps",
    },
    {
      id: "ownership",
      value: "100%",
      label: "Client-owned ad accounts & billing",
      hint: "Tap to see rules",
    },
    {
      id: "tiers",
      value: "3 Tiers",
      label: "Transparent pay-per-qualified-lead model",
      hint: "Tap to compare tiers",
    },
    {
      id: "commission",
      value: "10 / 15 / 20%",
      label: "Percentage commission tiers by channel",
      hint: "Tap for quick ₹ math",
    },
  ] satisfies MetricItem[],
  services: [
    {
      id: "website",
      title: "Websites & Landing Pages",
      summary:
        "Fast, mobile-first sites built to turn local searches and ad clicks into phone calls, WhatsApp chats, and form inquiries.",
      pricingModel: "Fixed one-time setup fee",
      deliverables: [
        "Mobile-first responsive design",
        "Click-to-call, WhatsApp & lead form",
        "Basic on-page SEO & conversion tracking",
      ],
      icon: "globe",
    },
    {
      id: "google-ads",
      title: "Google Ads Setup & Management",
      summary:
        "Capture high-intent customers actively searching for your service nearby, with clean keyword targeting and end-to-end call tracking.",
      pricingModel: "Setup fee + per-lead commission",
      deliverables: [
        "Search campaign & keyword structure",
        "High-converting ad copy & extensions",
        "Conversion tracking & ongoing optimization",
      ],
      icon: "search",
    },
    {
      id: "meta-ads",
      title: "Meta Ads Setup & Management",
      summary:
        "Put your business in front of nearby homeowners and buyers on Facebook & Instagram with clear offers and instant lead capture.",
      pricingModel: "Setup fee + per-lead commission",
      deliverables: [
        "Local audience & radius targeting",
        "Static ad copy & creative briefs",
        "Instant lead forms & Meta Pixel setup",
      ],
      icon: "megaphone",
    },
    {
      id: "local-seo",
      title: "Local SEO & Google Business Profile",
      summary:
        "Show up accurately on Google Maps across every branch and service area so nearby customers find and trust you first.",
      pricingModel: "Fixed setup fee (add-on)",
      deliverables: [
        "Single or multi-branch GBP setup",
        "Service areas, categories & attributes",
        "Direct Google review link workflow",
      ],
      icon: "map-pin",
    },
  ] satisfies ServiceItem[],
  groundRules: [
    {
      title: "You fund ad spend directly",
      detail:
        "Google & Meta always bill your own card inside your own ad account. Zero hidden markup.",
    },
    {
      title: "Clear qualified lead rules",
      detail:
        "We agree before launch what counts as a billable lead — no spam, wrong numbers, or duplicates.",
    },
    {
      title: "Fixed setup, fair commission",
      detail:
        "A one-time setup fee covers your build and launch. Ongoing commission only runs on real leads.",
    },
    {
      title: "Tracked in one transparent log",
      detail:
        "Every call, form, and WhatsApp inquiry is logged and reconciled with you every month.",
    },
  ],
  caseStudy: {
    id: "001-EXITPESTCONTROL",
    client: "Exit Pest Control",
    niche: "Local Pest Control Services",
    stage: "Stage 3: Build — 2nd Branch GBP Setup",
    summary:
      "Helped a growing local pest control brand tighten its online presence, fix ad tracking issues, and expand visibility for a second service branch.",
    highlights: [
      {
        label: "Website",
        status: "Completed",
        detail: "Conversion-focused site with direct lead capture",
      },
      {
        label: "Ads Troubleshooting",
        status: "Completed",
        detail: "Campaign setup & tracking issues resolved",
      },
      {
        label: "Local SEO / GBP",
        status: "In Progress",
        detail: "Adding & optimizing a 2nd branch Google Business Profile",
      },
    ],
  },
  workflowSteps: [
    {
      phase: "01",
      title: "Discovery Brief",
      summary:
        "We map what you sell, your service area, ideal customers, and the exact definition of a qualified lead.",
      outcome: "Clear brief & ad budget plan",
    },
    {
      phase: "02",
      title: "Proposal & Setup Fee",
      summary:
        "One-page scope covering fixed setup fee, per-lead commission tier, and the client-funded ad spend rule.",
      outcome: "Written terms & 50% deposit",
    },
    {
      phase: "03",
      title: "Build & Tracking",
      summary:
        "We craft your mobile-first site, WhatsApp/call CTAs, Google/Meta campaign structure, and tracking pixels.",
      outcome: "Launch-ready site & ad campaigns",
    },
    {
      phase: "04",
      title: "Launch & Handover",
      summary:
        "Site goes live on your domain, your card connects directly to your ad accounts, and every lead event is tested.",
      outcome: "Live lead engine & balance closed",
    },
    {
      phase: "05",
      title: "Monthly Growth Mode",
      summary:
        "Every incoming lead is logged as Qualified, Spam, or Duplicate. We reconcile monthly and keep optimizing ads.",
      outcome: "Verified leads & commission billing",
    },
    {
      phase: "06",
      title: "Reporting & Scale",
      summary:
        "Review channel performance, refine offers and targeting, or expand to new service areas and branches.",
      outcome: "Predictable local pipeline",
    },
  ] satisfies WorkflowStep[],
  leadTiers: [
    {
      id: "meta",
      label: "Tier A · Meta Ads Lead",
      channel: "Facebook & Instagram instant lead forms",
      commissionPct: 10,
      description: "Broad local awareness & instant offer inquiries",
      defaultEnabled: true,
      defaultShare: 0.4,
    },
    {
      id: "web",
      label: "Tier B · Website / WhatsApp",
      channel: "Landing page form & WhatsApp chat leads",
      commissionPct: 15,
      description: "Warm prospects exploring your site & services",
      defaultEnabled: true,
      defaultShare: 0.35,
    },
    {
      id: "google",
      label: "Tier C · Google Search Call",
      channel: "High-intent search clicks & direct booking calls",
      commissionPct: 20,
      description: "Ready-to-buy customers actively searching right now",
      defaultEnabled: true,
      defaultShare: 0.25,
    },
  ] satisfies LeadTier[],
  multiplierPresets: [
    { label: "Standard (1×)", value: 1, hint: "10% / 15% / 20%" },
    { label: "Light (0.5×)", value: 0.5, hint: "5% / 7.5% / 10%" },
    { label: "Reduced (0.75×)", value: 0.75, hint: "7.5% / 11.3% / 15%" },
    { label: "Full-Service (1.25×)", value: 1.25, hint: "12.5% / 18.8% / 25%" },
  ],
  faqs: [
    {
      question: "Do I pay HTK Studio for my Google or Meta ad spend?",
      answer:
        "No. You connect your own card directly inside your own Google Ads and Meta Ads accounts. HTK Studio never holds or marks up your ad budget.",
    },
    {
      question: "What counts as a 'qualified lead'?",
      answer:
        "Before we launch, we agree on the exact rule in writing. Typically it is a real person inside your service area who calls, submits the form, or messages on WhatsApp about your service — excluding spam, wrong numbers, job seekers, and duplicate contacts within 30 days.",
    },
    {
      question: "How do the 10% / 15% / 20% commission tiers work?",
      answer:
        "They are percentage commission rates by lead channel: Meta lead forms sit at Tier A (10%), Website/WhatsApp inquiries at Tier B (15%), and high-intent Google Search calls at Tier C (20%). The commission is calculated as a percentage of revenue generated from qualified leads in INR (₹) — use the calculator above to adjust your job value and close rate.",
    },
    {
      question: "Why is there a fixed setup fee?",
      answer:
        "The one-time setup fee (typically 50% upfront, 50% at launch) covers building your mobile-first website, configuring tracking pixels, optimizing your Google Business Profile, and preparing your ad campaigns properly from day one.",
    },
    {
      question: "Do you handle video ad production right now?",
      answer:
        "Right now we focus tightly on high-converting websites, Google Ads, Meta static ad campaigns, and Local SEO / Google Business Profiles so we deliver fast, measurable results. Custom requests and video ads are scoped case-by-case.",
    },
    {
      question: "What if I already have a website or Google Business Profile?",
      answer:
        "No problem. We can audit what you already have, fix conversion or tracking gaps, add a new branch to your Google Business Profile, and plug in paid search or Meta campaigns directly.",
    },
  ] satisfies FaqItem[],
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(customText?: string): string {
  const message = encodeURIComponent(
    customText || siteConfig.contact.whatsappDefaultText,
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${message}`;
}
