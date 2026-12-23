import type { Metadata, Viewport } from "next";
import { Geist, Space_Mono, Syne } from "next/font/google";
import { profile, seo } from "@/data/portfolio";
import { introScript } from "@/lib/intro";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { QuantumField } from "@/components/ui/QuantumField";
import { CrosshairCursor } from "@/components/ui/CrosshairCursor";
import { HudFrame } from "@/components/ui/HudFrame";
import "./globals.css";

/* Display — distinctive geometric grotesque (variable). */
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

/* Body — clean, modern, not Inter (variable). */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

/* Mono — HUD chrome, labels, telemetry. */
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: seo.title,
  description: seo.description,
  keywords: [...seo.keywords],
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: seo.title,
    description: seo.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${geist.variable} ${spaceMono.variable}`}
      // The inline intro script may set data-intro / data-ready before hydration.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`.intro-loader{display:none!important}[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}.enter-word,.enter-up,.enter-card,.enter-pop,.enter-nav{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[200] -translate-y-24 rounded-sm bg-apricot px-5 py-3 font-mono text-sm font-bold text-ink transition-transform duration-300 focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <IntroLoader />
          <QuantumField />
          <HudFrame />
          <CrosshairCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
