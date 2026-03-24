import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import PageTransition from "@/components/PageTransition";
import { Providers } from "@/components/Providers";
import { LanguageProvider } from "@/lib/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL('https://cannigionexperience.com'),
  icons: {
    icon: "/favicon-512.png",
  },
  title: {
    default: "Cannigionexperience — Noleggio Barche Esclusivo | Cannigione, Sardegna",
    template: "%s | Cannigionexperience"
  },
  description:
    "Noleggio esclusivo Clubman 30 a Cannigione. Arcipelago di La Maddalena, Costa Smeralda e le calette più belle. Skipper esperto, aperitivo incluso. Da €700. | Exclusive Clubman 30 charter in Cannigione, Sardinia. La Maddalena Archipelago, Costa Smeralda and the most beautiful coves. Expert skipper, aperitif included. From €700.",
  keywords: ["noleggio barche", "Cannigione", "La Maddalena", "Sardegna", "gita in barca", "skipper", "Arcipelago", "Costa Smeralda", "boat rental", "Sardinia", "boat trip"],
  openGraph: {
    url: 'https://cannigionexperience.com',
    siteName: 'Cannigionexperience',
    title: "Cannigionexperience — Noleggio Barche Esclusivo | Sardegna",
    description:
      "Naviga tra le meraviglie dell'Arcipelago di La Maddalena. Noleggio esclusivo Clubman 30 dal Pontile Albatros, Cannigione. | Navigate the wonders of the La Maddalena Archipelago. Exclusive Clubman 30 charter from Pontile Albatros, Cannigione.",
    images: ['/images/fleet/joker-780-02.jpg'],
    locale: "it_IT",
    type: "website",
  },
  alternates: {
    canonical: 'https://cannigionexperience.com',
    languages: {
      'it': '/',
      'en': '/?lang=en',
      'de': '/?lang=de',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-[Jost] bg-cool-white text-navy antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BoatRental",
              name: "Cannigionexperience",
              description:
                "Exclusive boat charter in Cannigione, Sardinia. La Maddalena Archipelago.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Via Lungomare A. Doria",
                addressLocality: "Cannigione",
                postalCode: "07021",
                addressRegion: "Sardinia",
                addressCountry: "IT",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 41.1320,
                longitude: 9.5178,
              },
              telephone: "+39 3880496719",
              email: "info@cannigionexperience.com",
              image: "/images/fleet/joker-780-02.jpg",
              areaServed: "La Maddalena Archipelago, Sardinia",
              priceRange: "€€€",
              openingHours: "May-October 09:00-19:00",
            }),
          }}
        />
        <div className="grain-overlay" />
        <LanguageProvider>
          <Providers>
            <Navbar />
            <main><PageTransition>{children}</PageTransition></main>
            <Footer />
            <WhatsAppButton />
            <ExitIntentPopup />
          </Providers>
        </LanguageProvider>
      </body>
    </html>
  );
}
