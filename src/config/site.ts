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
 * Single source of truth for HTK Studios branding and contact info.
 * Commission percentages below are illustrative examples for the calculator
 * only — the final percentage is agreed with each business before work starts.
 */
export const siteConfig = {
  name: "HTK Studios",
  tagline: "Built to be found. Wired to bring leads.",
  legacyTagline: "Turning products into presence",
  description:
    "HTK Studios helps local small businesses and startups build a strong online presence and generate qualified leads through mobile-first websites, Google & Meta Ads, and Local SEO.",
  contact: {
    phoneDisplay: "+46 768 944 740",
    phoneHref: "tel:+46768944740",
    whatsappNumber: "46768944740",
    whatsappDefaultText:
      "Hi HTK Studios! I want to get my business online and generate qualified leads.",
    email: "udaykiranhari07@gmail.com",
    location: "Remote · Serving Local Businesses & Startups Online Across India",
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
      value: "Example %",
      label: "Illustrative commission by lead channel",
      hint: "Tap to see the example",
    },
    {
      id: "commission",
      value: "Agreed upfront",
      label: "Final percentage set per business, in writing",
      hint: "Tap for example ₹ math",
    },
  ] satisfies MetricItem[],
  services: [
    {
      id: "website",
      title: "Websites & Landing Pages",
      summary:
        "Fast, mobile-first sites built to turn local searches and ad clicks into phone calls, WhatsApp chats, and form inquiries.",
      pricingModel: "Quoted per business, agreed upfront",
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
      pricingModel: "Agreed upfront — no spam or fake leads billed",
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
      pricingModel: "Agreed upfront — no spam or fake leads billed",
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
      pricingModel: "Quoted per business (add-on)",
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
      title: "Terms agreed before work starts",
      detail:
        "Setup and any commission percentage are agreed with your business upfront, in writing. Commission only ever runs on real, qualified leads — never spam or fake enquiries.",
    },
    {
      title: "Tracked in one transparent log",
      detail:
        "Every call, form, and WhatsApp inquiry is logged and reconciled with you every month.",
    },
  ],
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
      title: "Proposal & Agreed Terms",
      summary:
        "One-page scope covering the work, the agreed percentage (if any), and the client-funded ad spend rule.",
      outcome: "Written terms agreed upfront",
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
      outcome: "Live lead engine, tested end to end",
    },
    {
      phase: "05",
      title: "Monthly Growth Mode",
      summary:
        "Every incoming lead is logged as Qualified, Spam, or Duplicate. We reconcile monthly and keep optimizing ads.",
      outcome: "Verified leads, reconciled with you",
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
      label: "Example · Meta Ads Lead",
      channel: "Facebook & Instagram instant lead forms",
      commissionPct: 10,
      description: "Broad local awareness & instant offer inquiries",
      defaultEnabled: true,
      defaultShare: 0.4,
    },
    {
      id: "web",
      label: "Example · Website / WhatsApp",
      channel: "Landing page form & WhatsApp chat leads",
      commissionPct: 15,
      description: "Warm prospects exploring your site & services",
      defaultEnabled: true,
      defaultShare: 0.35,
    },
    {
      id: "google",
      label: "Example · Google Search Call",
      channel: "High-intent search clicks & direct booking calls",
      commissionPct: 20,
      description: "Ready-to-buy customers actively searching right now",
      defaultEnabled: true,
      defaultShare: 0.25,
    },
  ] satisfies LeadTier[],
  multiplierPresets: [
    { label: "Example rates (1×)", value: 1, hint: "10% / 15% / 20% example" },
    { label: "Light (0.5×)", value: 0.5, hint: "5% / 7.5% / 10%" },
    { label: "Reduced (0.75×)", value: 0.75, hint: "7.5% / 11.3% / 15%" },
    { label: "Full-Service (1.25×)", value: 1.25, hint: "12.5% / 18.8% / 25%" },
  ],
  faqs: [
    {
      question: "Do I pay HTK Studios for my Google or Meta ad spend?",
      answer:
        "No. You connect your own card directly inside your own Google Ads and Meta Ads accounts. HTK Studios never holds or marks up your ad budget.",
    },
    {
      question: "What counts as a 'qualified lead'?",
      answer:
        "Before we launch, we agree on the exact rule in writing. Typically it is a real person inside your service area who calls, submits the form, or messages on WhatsApp about your service — excluding spam, wrong numbers, job seekers, and duplicate contacts within 30 days.",
    },
    {
      question: "How does commission work?",
      answer:
        "There is no fixed rate card. The calculator uses example percentages (10% / 15% / 20% by channel) just to illustrate the maths. Your actual percentage — if commission is part of your plan at all — is agreed with your business upfront, in writing, before any work starts, and it only ever applies to real qualified leads. No spam, wrong numbers, or fake enquiries are ever billed.",
    },
    {
      question: "What does the setup cover, and what does it cost?",
      answer:
        "Setup covers building your mobile-first website, configuring tracking, optimizing your Google Business Profile, and preparing your ad campaigns properly from day one. The cost is quoted for your business and agreed upfront before work starts — no surprises later.",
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
