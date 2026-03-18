import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PageTransition from "@/components/PageTransition";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  icons: {
    icon: "/favicon-512.png",
  },
  title: "Cannigionexperience — Noleggio Gommoni e Barche | Cannigione, Sardegna",
  description:
    "Noleggio gommoni e barche con o senza skipper a Cannigione, Sardegna. Scopri l'Arcipelago di La Maddalena, Costa Smeralda e le calette più belle. Courtesy car inclusa.",
  openGraph: {
    title: "Cannigionexperience — Noleggio Barche | Sardegna",
    description:
      "Naviga tra le meraviglie dell'Arcipelago di La Maddalena. Noleggio gommoni con o senza skipper dal Pontile Albatros, Cannigione.",
    images: ["/images/fleet/joker-780-02.jpg"],
    locale: "it_IT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it">
      <body className="font-[Jost] bg-cool-white text-navy antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BoatRental",
              name: "Cannigionexperience",
              description:
                "Noleggio gommoni e barche con o senza skipper a Cannigione, Sardegna. Arcipelago di La Maddalena.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Via Lungomare A. Doria",
                addressLocality: "Cannigione",
                postalCode: "07021",
                addressRegion: "Sardegna",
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
            }),
          }}
        />
        <div className="grain-overlay" />
        <Providers>
          <Navbar />
          <main><PageTransition>{children}</PageTransition></main>
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
