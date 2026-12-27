import type { ChatAction } from "./types";

interface BotReply {
  text: string;
  action?: ChatAction;
}

export const QUICK_QUESTIONS: string[] = [
  "How do 10% / 15% / 20% tiers work?",
  "Who pays for Google & Meta ads?",
  "Show me the 6-step process",
  "What services do you offer?",
];

export function generateBotReply(input: string): BotReply {
  const q = input.toLowerCase();

  if (
    q.includes("tier") ||
    q.includes("percent") ||
    q.includes("%") ||
    q.includes("commission") ||
    q.includes("10") ||
    q.includes("15") ||
    q.includes("20") ||
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("fee")
  ) {
    return {
      text: "HTK Studio uses percentage-based commission tiers by lead channel:\n• Tier A — Meta Ads: 10%\n• Tier B — Website / WhatsApp: 15%\n• Tier C — Google Search Calls: 20%\n\nA one-time setup fee covers your site & tracking build, and ongoing commission only applies to real qualified leads. Try the calculator to plug in your average job value in ₹!",
      action: { label: "Open Commission Calculator", href: "#calculator" },
    };
  }

  if (
    q.includes("ad spend") ||
    q.includes("who pays") ||
    q.includes("card") ||
    q.includes("billing") ||
    q.includes("budget") ||
    q.includes("account")
  ) {
    return {
      text: "You always pay Google & Meta directly using your own card inside your own ad account. HTK Studio never holds, marks up, or controls your ad budget — 100% ownership stays with you.",
      action: { label: "See Ground Rules", href: "#highlights" },
    };
  }

  if (
    q.includes("step") ||
    q.includes("process") ||
    q.includes("how it works") ||
    q.includes("workflow") ||
    q.includes("timeline")
  ) {
    return {
      text: "Every project follows our 6-step lifecycle:\n01. Discovery Brief\n02. Proposal & Setup Fee\n03. Build & Tracking\n04. Launch & Handover\n05. Monthly Growth Mode\n06. Reporting & Scale\n\nTap through each phase interactively in the Process section!",
      action: { label: "Explore 6-Step Process", href: "#process" },
    };
  }

  if (
    q.includes("service") ||
    q.includes("offer") ||
    q.includes("website") ||
    q.includes("seo") ||
    q.includes("gbp") ||
    q.includes("google") ||
    q.includes("meta")
  ) {
    return {
      text: "We offer 4 core services tailored for local businesses & startups:\n1. Mobile-first Websites & Landing Pages\n2. Google Ads Setup & Management\n3. Meta (Facebook/Instagram) Ads\n4. Local SEO & Google Business Profile (including multi-branch setups)",
      action: { label: "View Core Services", href: "#services" },
    };
  }

  if (
    q.includes("qualified") ||
    q.includes("spam") ||
    q.includes("fake") ||
    q.includes("lead")
  ) {
    return {
      text: "Before launch, we define 'qualified lead' together in writing. Usually that's a real person inside your service area who calls, submits a form, or messages on WhatsApp about your service — never spam, wrong numbers, job seekers, or 30-day duplicates.",
      action: { label: "Read Full FAQ", href: "#faq" },
    };
  }

  if (
    q.includes("start") ||
    q.includes("contact") ||
    q.includes("call") ||
    q.includes("whatsapp") ||
    q.includes("quote") ||
    q.includes("hire") ||
    q.includes("book")
  ) {
    return {
      text: "The fastest way to kick off is to share your business name, city, and goal in our quick form — we'll reply with a clear 1-page scope!",
      action: {
        label: "Go to Inquiry Form",
        href: "#contact",
      },
    };
  }

  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return {
      text: "Hey there! I'm the HTK Studio assistant. Ask me about our 10% / 15% / 20% commission tiers, websites, Google & Meta Ads, or how we launch your local lead engine in 6 simple steps.",
      action: { label: "Estimate My ROI (₹)", href: "#calculator" },
    };
  }

  return {
    text: "Great question! I can explain our 4 core services, the 10% / 15% / 20% commission tiers, client-owned ad accounts, or our 6-step launch process — or connect you straight to the team for a custom quote.",
    action: { label: "Request a Free Scope", href: "#contact" },
  };
}
