import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ECKER-KÁN & PARTNERS | Advokátska kancelária Bratislava",
    template: "%s | ECKER-KÁN & PARTNERS",
  },
  applicationName: "ECKER-KÁN & PARTNERS",
  category: "legal",
  description:
    "Advokátska kancelária ECKER-KÁN & PARTNERS. Viac ako 25 rokov poskytujeme právne služby najvyššej kvality v Bratislave. Špecializácia: súdne spory, konkurzy, reštrukturalizácie, komplexné právne poradenstvo a zastupovanie klientov.",
  keywords: [
    "advokátska kancelária Bratislava",
    "právne služby Bratislava",
    "advokát Bratislava",
    "právne poradenstvo",
    "súdne spory",
    "konkurzy",
    "reštrukturalizácie",
    "vymáhanie pohľadávok",
    "právny zástupca",
    "obchodné právo",
    "ECKER-KÁN",
    "advokát Staré Mesto",
    "právnik Bratislava",
  ],
  authors: [{ name: "ECKER-KÁN & PARTNERS" }],
  creator: "ECKER-KÁN & PARTNERS",
  publisher: "ECKER-KÁN & PARTNERS",
  metadataBase: new URL("https://www.ecker-kan.sk"),
  alternates: {
    canonical: "https://www.ecker-kan.sk",
    languages: {
      "sk-SK": "/",
      sk: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "sk_SK",
    url: "https://www.ecker-kan.sk",
    siteName: "ECKER-KÁN & PARTNERS",
    title: "ECKER-KÁN & PARTNERS | Advokátska kancelária Bratislava",
    description:
      "Tradícia, stabilita a skúsenosti. Komplexné právne poradenstvo, zastupovanie v súdnych sporoch a vymáhanie pohľadávok pre podniky aj jednotlivcov.",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
        alt: "ECKER-KÁN & PARTNERS Logo",
      },
      {
        url: "/favicon.png",
        width: 1200,
        height: 630,
        alt: "ECKER-KÁN & PARTNERS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ECKER-KÁN & PARTNERS | Advokátska kancelária Bratislava",
    description:
      "Viac ako 25 rokov poskytujeme právne služby najvyššej kvality. Súdne spory, konkurzy, právne poradenstvo.",
    images: ["/logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/favicon.svg" },
    ],
  },
  verification: {
    // Add your verification codes when available
    // google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#580c25" />
        <link rel="canonical" href="https://www.ecker-kan.sk" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LegalService",
              "@id": "https://www.ecker-kan.sk/#legalservice",
              name: "ECKER-KÁN & PARTNERS, s.r.o.",
              url: "https://www.ecker-kan.sk",
              email: "v.kan@ecker-kan.sk",
              telephone: "+421250202911",
              logo: "https://www.ecker-kan.sk/logo.svg",
              areaServed: "SK",
              foundingDate: "1991",
              founder: { "@type": "Person", name: "JUDr. Vladimír Kán" },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                telephone: "+421250202911",
                email: "v.kan@ecker-kan.sk",
                areaServed: "SK",
                availableLanguage: ["sk"]
              },
              address: [
                {
                  "@type": "PostalAddress",
                  streetAddress: "Nám. M. Benku 9/C1",
                  addressLocality: "Bratislava",
                  postalCode: "811 07",
                  addressCountry: "SK",
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 48.15322474411001,
                    longitude: 17.12267988927482
                  },
                  hasMap: "https://www.google.com/maps?q=48.15322474411001,17.12267988927482"
                },
                {
                  "@type": "PostalAddress",
                  streetAddress: "Zelená 2",
                  addressLocality: "Bratislava",
                  postalCode: "811 01",
                  addressCountry: "SK",
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 48.14321495648144,
                    longitude: 17.107517296137
                  },
                  hasMap: "https://www.google.com/maps?q=48.14321495648144,17.107517296137"
                },
              ],
              sameAs: [],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://www.ecker-kan.sk/#website",
              url: "https://www.ecker-kan.sk",
              name: "ECKER-KÁN & PARTNERS",
              inLanguage: "sk-SK",
              potentialAction: [{
                "@type": "ContactAction",
                target: "https://www.ecker-kan.sk/#kontakt",
                name: "Kontaktujte nás"
              }]
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a id="top" />
        <Navbar />
        <div className="pt-16">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
