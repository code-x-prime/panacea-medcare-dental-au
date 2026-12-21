import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/config/site";
import { Analytics, GoogleTag } from "@/components/layout/Analytics";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { ScrollButton } from "@/components/layout/ScrollButton";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion";
import "./globals.css";

const body = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Dental treatment in India for Australian patients | Panacea Medcare", template: "%s | Panacea Medcare" },
  description: "Explore dental implants, All-on-4/6 and full-mouth rehabilitation options in India with personal support from an Australian Patient Coordinator.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={body.variable} data-scroll-behavior="smooth">
      <head>
        <GoogleTag />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 rounded bg-surface p-3 font-bold focus:not-sr-only focus:fixed focus:left-2 focus:top-2">Skip to main content</a>
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CookieConsent />
          <ScrollButton />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
