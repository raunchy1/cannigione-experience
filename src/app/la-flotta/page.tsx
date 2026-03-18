"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Zap, Gauge, Navigation, Bath, Shield, Sun, Waves, Anchor } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import MagneticButton from "@/components/MagneticButton";

const ease = [0.16, 1, 0.3, 1] as const;
const heroClip = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0 },
  visible: (d: number) => ({
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    transition: { duration: 1.2, ease, delay: d },
  }),
};

const WA_URL = "https://wa.me/393880496719?text=Ciao%2C%20vorrei%20informazioni%20sul%20noleggio%20del%20Clubman%2030";

const specs = [
  { Icon: Zap, value: "2 x 300 HP", label: "Doppio motore" },
  { Icon: Gauge, value: "40+ nodi", label: "Velocità massima" },
  { Icon: Navigation, value: "30 nodi", label: "Velocità di crociera" },
  { Icon: Bath, value: "Bagno a bordo", label: "Comfort totale" },
];

const features = [
  { Icon: Sun, text: "Tendalino parasole" },
  { Icon: Shield, text: "Dotazioni di sicurezza complete" },
  { Icon: Waves, text: "Scaletta bagno" },
  { Icon: Anchor, text: "Ancora e cime di ormeggio" },
];

export default function FlottaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden flex items-end">
        <Image src="/images/fleet/joker-780-01.jpg" alt="Clubman 30 — Cannigionexperience" fill className="object-cover" priority quality={90} sizes="100vw" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(10,22,40,0.8) 0%, transparent 60%)" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-20 pb-16 w-full">
          <motion.p
            className="text-[11px] font-[Jost] font-semibold tracking-[0.35em] uppercase text-white/50 mb-4"
            variants={heroClip} initial="hidden" animate="visible" custom={0.2}
          >
            CANNIGIONEXPERIENCE
          </motion.p>
          <motion.h1
            className="font-[Cormorant_Garamond] italic text-[clamp(3rem,8vw,96px)] text-white font-light leading-[0.95]"
            variants={heroClip} initial="hidden" animate="visible" custom={0.5}
          >
            Clubman 30
          </motion.h1>
          <motion.p
            className="font-[Jost] text-[16px] text-white/60 mt-4"
            variants={heroClip} initial="hidden" animate="visible" custom={0.8}
          >
            La nostra imbarcazione di punta &mdash; anno 2026
          </motion.p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-[100px] bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Images */}
            <div>
              <motion.div
                className="relative h-[400px] lg:h-[500px] overflow-hidden mb-4 boat-image"
                initial={{ opacity: 0, scale: 1.05 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
              >
                <Image src="/images/fleet/joker-780-01.jpg" alt="Clubman 30" fill className="object-cover" sizes="50vw" />
              </motion.div>
              <motion.div
                className="relative h-[250px] overflow-hidden boat-image"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.7, ease }}
              >
                <Image src="/images/fleet/joker-780-02.jpg" alt="Clubman 30 dettaglio" fill className="object-cover" sizes="50vw" />
              </motion.div>
            </div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              <span className="inline-block bg-sky text-white text-[10px] font-[Jost] tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">
                NOLEGGIO IN ESCLUSIVA
              </span>
              <h2 className="font-[Cormorant_Garamond] italic text-[clamp(2.5rem,5vw,64px)] text-navy font-light mb-6">
                Clubman 30
              </h2>

              <p className="text-[15px] font-[Jost] font-light text-[#555] leading-[1.8] mb-4">
                Il Clubman 30 &egrave; l&apos;imbarcazione perfetta per esplorare l&apos;Arcipelago di La Maddalena in totale comfort e sicurezza. Nuovissimo &mdash; anno 2026 &mdash; con doppio motore da 300hp per prestazioni eccezionali, velocit&agrave; di crociera a 30 nodi e un bagno a bordo per la massima comodit&agrave; durante le escursioni pi&ugrave; lunghe.
              </p>
              <p className="text-[15px] font-[Jost] font-light text-[#555] leading-[1.8] mb-10">
                Disponibile in esclusiva &mdash; l&apos;intera imbarcazione &egrave; tua per la giornata. Nessun altro passeggero, solo voi.
              </p>

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                {specs.map((spec) => (
                  <div key={spec.label} className="border border-sky/15 p-4">
                    <spec.Icon size={24} strokeWidth={1} className="text-sky mb-2" />
                    <p className="text-[15px] text-navy font-medium">{spec.value}</p>
                    <p className="text-[11px] font-[Jost] font-semibold tracking-[0.1em] uppercase text-[#aaa]">{spec.label}</p>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3 mb-10">
                {features.map((f) => (
                  <div key={f.text} className="flex items-center gap-3 text-[14px] text-[#555] font-light">
                    <f.Icon size={18} strokeWidth={1} className="text-sky flex-shrink-0" />
                    {f.text}
                  </div>
                ))}
              </div>

              {/* Highlight box */}
              <div className="bg-sky/[0.06] border-l-[3px] border-sky px-6 py-5 mb-8">
                <p className="font-[Cormorant_Garamond] italic text-[20px] text-navy leading-[1.5]">
                  Noleggio in esclusiva &mdash; prezzi a partire da &euro;700 indipendentemente dal numero di persone a bordo.
                </p>
              </div>

              <MagneticButton
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sky text-white px-10 py-4 text-[13px] font-[Jost] font-semibold tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors inline-block"
              >
                Richiedi disponibilit&agrave; &rarr;
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Il Tuo Skipper */}
      <section className="bg-navy py-[120px]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[60%_40%] gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              <p className="text-[11px] font-[Jost] font-semibold tracking-[0.3em] uppercase text-sky mb-4">
                IL TUO SKIPPER
              </p>
              <h2 className="font-[Cormorant_Garamond] italic text-[clamp(2rem,5vw,56px)] text-white font-light leading-[1.1] mb-6">
                Natale conosce ogni segreto dell&apos;arcipelago
              </h2>
              <div className="w-[50px] h-px bg-sky mb-8" />
              <div className="space-y-5 text-[16px] font-[Jost] font-light text-white/75 leading-[1.9]">
                <p>
                  Non &egrave; solo un pilota. &Egrave; la persona che ha navigato queste acque per anni, che conosce ogni caletta nascosta, ogni corrente, ogni angolo segreto dell&apos;Arcipelago di La Maddalena che non troverai su nessuna guida turistica.
                </p>
                <p>
                  Con Natale a bordo non sei un turista &mdash; sei un ospite di qualcuno che ama profondamente questo mare. Quella differenza si sente in ogni momento della giornata, dalla partenza dal Pontile Albatros fino al tramonto sull&apos;acqua.
                </p>
              </div>

              <div className="mt-8 bg-sky/10 border-l-[3px] border-sky px-6 py-5">
                <p className="font-[Cormorant_Garamond] italic text-[20px] text-white leading-[1.5]">
                  &ldquo;Natale una guida insostituibile e la barca di una comodit&agrave; ineguagliabile.&rdquo;
                </p>
                <p className="font-[Jost] text-[12px] text-white/50 mt-2">
                  &mdash; emadiru &middot; Google 5/5
                </p>
              </div>

              <div className="mt-8">
                <MagneticButton
                  href="https://wa.me/393880496719?text=Ciao%20Natale%2C%20vorrei%20prenotare%20un'escursione%20con%20skipper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sky text-white px-10 py-4 text-[13px] font-[Jost] font-semibold tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors inline-block"
                >
                  Naviga con Natale &rarr;
                </MagneticButton>
              </div>
            </motion.div>

            <motion.div
              className="relative h-[500px] lg:h-[600px] overflow-hidden boat-image order-first lg:order-last"
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
            >
              <Image src="/images/skipper-natale.jpg" alt="Skipper Natale" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-navy pt-0 pb-[100px]">
        <div className="max-w-6xl mx-auto px-8"><div className="h-px bg-white/[0.08] mb-[100px]" /></div>
        <motion.div className="max-w-3xl mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
          <SectionTitle label="PRONTO A PARTIRE?" title="Il Clubman 30 ti aspetta" light />
          <p className="text-white/50 text-lg mb-10 -mt-10">Contattaci su WhatsApp per verificare la disponibilit&agrave;</p>
          <MagneticButton
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-sky text-white px-12 py-4 text-lg font-[Jost] font-medium hover:bg-sky-dark transition-colors"
          >
            Prenota su WhatsApp &rarr;
          </MagneticButton>
        </motion.div>
      </section>
    </>
  );
}
