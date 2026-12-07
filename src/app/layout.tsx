import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { profile, seo } from "@/data/portfolio";
import { introScript } from "@/lib/intro";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { BackgroundBlobs } from "@/components/ui/BackgroundBlobs";
import { CursorGlow } from "@/components/ui/CursorGlow";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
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
  themeColor: "#2a2f42",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      // The inline intro script may set data-intro before hydration.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`.intro-loader{display:none!important}[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}pre [data-rest]{visibility:visible!important}.enter-word,.enter-up,.enter-card,.enter-pop,.enter-nav{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[200] -translate-y-24 rounded-full bg-apricot px-5 py-3 font-medium text-ink transition-transform duration-300 focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <IntroLoader />
          <BackgroundBlobs />
          <CursorGlow />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
