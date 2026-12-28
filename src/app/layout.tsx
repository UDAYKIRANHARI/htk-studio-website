import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Set NEXT_PUBLIC_SITE_URL in Netlify once a custom domain is connected;
// until then Netlify's automatic URL is used so OG previews still resolve.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  verification: { google: "7XXMilLIOlvnKgRs17SbvBhvZ6KfVxh7kNwQgZGgjJY" },
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    type: "website",
    siteName: siteConfig.name,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/og-image.jpg"],
  },
  verification: { google: "7XXMilLIOlvnKgRs17SbvBhvZ6KfVxh7kNwQgZGgjJY" },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('htk-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent-soft)] selection:text-[#0e3449]">
        {children}
      </body>
    </html>
  );
}
