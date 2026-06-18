import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CookieBanner } from "@/components/cookie-banner";
import { StickyCta } from "@/components/sticky-cta";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { SITE } from "@/lib/site";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Rénovation & Agencement en Martinique`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "rénovation Martinique",
    "agencement Martinique",
    "rénovation intérieure",
    "cuisine sur-mesure",
    "salle de bain",
    "entreprise générale bâtiment",
    "Le Vauclin",
    "Fort-de-France",
  ],
  authors: [{ name: SITE.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE.name,
    title: `${SITE.name} — Rénovation & Agencement en Martinique`,
    description: SITE.description,
    url: SITE.url,
    images: [{ url: "/hero/slide-1.jpg", width: 1200, height: 675, alt: SITE.legalName }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Rénovation & Agencement`,
    description: SITE.description,
    images: ["/hero/slide-1.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE.legalName,
  image: `${SITE.url}/hero/slide-1.jpg`,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.contact.phoneDisplay,
  email: SITE.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Quartier Pointe Marin",
    addressLocality: SITE.contact.city,
    postalCode: "97227",
    addressRegion: "Martinique",
    addressCountry: "FR",
  },
  areaServed: SITE.contact.zones,
  priceRange: "€€€",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${dmSans.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-rouge focus:px-4 focus:py-2 focus:text-sm focus:text-blanc"
        >
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        <StickyCta />
        <WhatsAppFloat />
        <CookieBanner />
      </body>
    </html>
  );
}
