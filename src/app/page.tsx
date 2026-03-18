"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Anchor, User, Car, Phone, CalendarCheck, Wine, Waves, Music, Camera, Star, Check, X, Zap, Gauge, Navigation, Bath } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import Marquee from "@/components/Marquee";
import Counter from "@/components/Counter";
import HorizontalGallery from "@/components/HorizontalGallery";
import MagneticButton from "@/components/MagneticButton";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import DestinationModal from "@/components/DestinationModal";
import reviewsData from "@/../data/reviews.json";

const ease = [0.16, 1, 0.3, 1] as const;
const heroClip = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0 },
  visible: (d: number) => ({
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    transition: { duration: 1.2, ease, delay: d },
  }),
};

const WA_URL = "https://wa.me/393880496719?text=Ciao%2C%20vorrei%20informazioni%20sul%20noleggio%20barche%20a%20Cannigione";

const services = [
  {
    image: "/images/fleet/joker-650-01.jpg",
    Icon: Anchor,
    title: "Noleggio Senza Skipper",
    body: "Libertà totale di navigare in autonomia. Imbarcazioni facili da guidare, perfette per esplorare calette e spiagge a tuo ritmo.",
  },
  {
    image: "/images/fleet/joker-780-03.jpg",
    Icon: User,
    title: "Noleggio Con Skipper",
    body: "I nostri skipper professionisti ti guidano tra le meraviglie dell'arcipelago. Rilassati e goditi ogni momento a bordo.",
  },
  {
    image: "/images/fleet/joker-780-01.jpg",
    Icon: Car,
    title: "Courtesy Car Inclusa",
    body: "Ti veniamo a prendere dal centro di Cannigione e ti portiamo al Pontile Albatros. Un servizio pensato per te.",
  },
];

const destinations = [
  { name: "La Maddalena", subtitle: "Il cuore dell'arcipelago", image: "/images/destinations/maddalena.webp", key: "maddalena" },
  { name: "Isola Spargi", subtitle: "Calette nascoste", image: "/images/destinations/spargi.jpeg", key: "spargi" },
  { name: "Budelli", subtitle: "La leggendaria Spiaggia Rosa", image: "/images/destinations/budelli.jpg", key: "budelli" },
  { name: "Santa Maria", subtitle: "Acque cristalline", image: "/images/destinations/santamaria.jpg", key: "santamaria" },
  { name: "Caprera", subtitle: "Natura incontaminata", image: "/images/destinations/caprera.webp", key: "caprera" },
  { name: "Cala Coticcio", subtitle: "I Caraibi di Sardegna", image: "/images/destinations/coticcio.jpg", key: "coticcio" },
];

const steps = [
  { Icon: Phone, title: "Contattaci", body: "Scrivici su WhatsApp o email per verificare disponibilità e tariffe" },
  { Icon: CalendarCheck, title: "Prenota", body: "Scegli la tua imbarcazione, la data e l'opzione skipper" },
  { Icon: Car, title: "Courtesy Car", body: "Ti veniamo a prendere dal centro di Cannigione gratuitamente" },
  { Icon: Anchor, title: "Parti!", body: "Dal Pontile Albatros verso le meraviglie dell'arcipelago" },
];

const onboardServices = [
  { Icon: Wine, title: "Aperitivo di Benvenuto", body: "Prosecco e stuzzichini a bordo per iniziare l'escursione nel modo giusto" },
  { Icon: Waves, title: "Attrezzatura Snorkeling", body: "Maschere e pinne incluse per esplorare i fondali cristallini dell'arcipelago" },
  { Icon: Music, title: "Musica Bluetooth", body: "La tua playlist preferita mentre navighi tra le isole più belle del Mediterraneo" },
  { Icon: Camera, title: "Foto e Video", body: "Ricordi immortalati professionalmente. Le immagini della tua giornata indimenticabile" },
  { Icon: Anchor, title: "Clubman 30 — Anno 2026", body: "Barca nuovissima — doppio motore 300hp, bagno a bordo, massimo comfort e sicurezza" },
  { Icon: Star, title: "Skipper Esperto", body: "Natale e il suo team ti guidano verso calette segrete che non troverai su nessuna mappa" },
];

export default function HomePage() {
  const [selectedDest, setSelectedDest] = useState<string | null>(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const arrowOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <>
      {/* ===== HERO ===== */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY, scale: heroScale }}>
          <Image
            src="/images/hero-background.webp"
            alt="La Maddalena Laguna — Cannigionexperience"
            fill
            className="object-cover"
            priority
            quality={90}
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,22,40,0.4) 0%, transparent 50%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(10,22,40,0.8) 0%, transparent 55%)" }} />

        <div className="relative z-10 h-full flex flex-col justify-end px-8 sm:px-12 lg:px-20 pb-16 lg:pb-20 max-w-5xl">
          <motion.p
            className="text-[13px] font-[Jost] font-medium tracking-[0.25em] uppercase text-white/85 mb-5"
            style={{ textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}
            variants={heroClip} initial="hidden" animate="visible" custom={0.2}
          >
            CANNIGIONE &middot; ARCIPELAGO DI LA MADDALENA &middot; SARDEGNA
          </motion.p>

          <motion.h1
            className="mb-3"
            style={{ hyphens: "none", WebkitHyphens: "none", wordBreak: "keep-all", overflowWrap: "normal" }}
            variants={heroClip} initial="hidden" animate="visible" custom={0.5}
          >
            <span className="font-[Cormorant_Garamond] italic text-[clamp(80px,10vw,130px)] font-light text-white leading-[0.88] block">
              Cannigione
            </span>
            <motion.span
              className="font-[Cormorant_Garamond] italic text-[clamp(80px,10vw,130px)] font-light text-white leading-[0.88] block"
              variants={heroClip} initial="hidden" animate="visible" custom={0.65}
            >
              experience
            </motion.span>
          </motion.h1>

          <motion.p
            className="font-[Cormorant_Garamond] text-[clamp(1.3rem,4vw,36px)] text-white/75 mb-10"
            variants={heroClip} initial="hidden" animate="visible" custom={1.1}
          >
            Noleggio gommoni e barche &middot; Con o senza skipper
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.7, ease }}
          >
            <MagneticButton href="#flotta" className="border border-white/40 text-white px-8 py-3.5 text-[12px] font-[Jost] font-semibold tracking-[0.1em] uppercase hover:bg-white/10 transition-colors inline-block">
              Scopri la flotta
            </MagneticButton>
            <MagneticButton href="/contatti"
              className="bg-sky text-white px-8 py-3.5 text-[12px] font-[Jost] font-semibold tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors inline-block">
              Contattaci &rarr;
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30 text-xl"
          style={{ opacity: arrowOpacity }}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          &darr;
        </motion.div>
      </section>

      {/* ===== MARQUEE ===== */}
      <Marquee />

      {/* ===== SERVICES ===== */}
      <section className="py-[120px]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle label="I NOSTRI SERVIZI" title="Tre modi per vivere il mare" />

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease }}
              >
                <div className="relative h-[280px] overflow-hidden mb-6 boat-image">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="border-b-2 border-transparent group-hover:border-sky transition-colors duration-300 pb-6">
                  <s.Icon size={28} strokeWidth={1} className="text-sky mb-4" />
                  <h3 className="font-[Cormorant_Garamond] italic text-[24px] text-navy mb-3">{s.title}</h3>
                  <p className="text-[15px] font-[Jost] font-light text-[#666] leading-[1.7]">{s.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ONBOARD SERVICES ===== */}
      <section className="bg-navy py-[100px]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle label="TUTTO INCLUSO" title="Un'esperienza completa dal primo all'ultimo momento" light />
          <p className="text-center text-[18px] font-[Jost] text-white/60 -mt-10 mb-[60px]">
            A bordo non manca nulla. Pensiamo a tutto noi.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {onboardServices.map((s, i) => (
              <motion.div
                key={s.title}
                className="flex flex-col items-center text-center px-5 py-8 border border-sky/[0.15] rounded-[2px] hover:border-sky/40 hover:bg-sky/[0.04] transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease }}
              >
                <s.Icon size={32} strokeWidth={1} className="text-sky mb-5" />
                <h3 className="font-[Cormorant_Garamond] italic text-[22px] text-white mb-2.5">{s.title}</h3>
                <p className="text-[14px] font-[Jost] text-white/55 leading-[1.7]">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FLEET PREVIEW — CLUBMAN 30 ===== */}
      <section id="flotta" className="py-[120px] bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              <p className="text-[11px] font-[Jost] font-semibold tracking-[0.3em] uppercase text-sky mb-4">
                LA NOSTRA IMBARCAZIONE
              </p>
              <h2 className="font-[Cormorant_Garamond] italic text-[clamp(2.5rem,6vw,64px)] text-navy font-light leading-[1.05] mb-4">
                Clubman 30
              </h2>
              <span className="inline-block bg-sky text-white text-[10px] font-[Jost] tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6">
                NOLEGGIO IN ESCLUSIVA
              </span>
              <motion.div className="flex flex-wrap gap-2 mb-6"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.5 }}>
                {["2 x 300 HP", "40+ nodi", "Anno 2026", "Bagno a bordo"].map((s) => (
                  <span key={s} className="bg-cool-white px-3 py-1.5 text-[12px] text-[#666] border border-sky/20">{s}</span>
                ))}
              </motion.div>
              <motion.p
                className="text-[15px] font-[Jost] font-light text-[#3A3A3A] leading-[1.8] mb-6"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.7, ease }}
              >
                Nuovissima, potente e confortevole. Il Clubman 30 ti porta nelle calette pi&ugrave; esclusive dell&apos;arcipelago con velocit&agrave; e sicurezza. Disponibile solo in esclusiva &mdash; &egrave; tutta vostra.
              </motion.p>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
                <Link href="/la-flotta" className="text-[13px] font-[Jost] font-semibold tracking-[0.08em] uppercase text-sky hover:text-navy transition-colors">
                  Scopri la barca &rarr;
                </Link>
              </motion.div>
            </motion.div>

            {/* Image */}
            <motion.div
              className="relative h-[400px] lg:h-[520px] overflow-hidden boat-image"
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease }}
            >
              <Image src="/images/fleet/joker-780-01.jpg" alt="Clubman 30 — Cannigionexperience" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== IL TUO SKIPPER ===== */}
      <section className="bg-navy py-[120px]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[60%_40%] gap-12 lg:gap-16 items-center">
            {/* Text */}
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
                <p>
                  I nostri ospiti lo dicono chiaramente: la giornata con Natale &egrave; il ricordo pi&ugrave; bello della loro estate in Sardegna.
                </p>
              </div>

              {/* Testimonial highlight */}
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

            {/* Image */}
            <motion.div
              className="relative h-[500px] lg:h-[650px] overflow-hidden boat-image order-first lg:order-last"
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
            >
              <Image src="/images/skipper-natale.jpg" alt="Skipper Natale — Cannigionexperience" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <div className="bg-navy">
        <div className="max-w-6xl mx-auto grid grid-cols-3 md:grid-cols-5 divide-x divide-white/[0.08]">
          <Counter end={2} suffix="" label="Imbarcazioni" />
          <Counter end={8} suffix="" label="Persone max" />
          <Counter end={10} suffix="+" label="Destinazioni" />
          <Counter end={0} suffix="km" label="da Cannigione" />
          <Counter end={5} suffix="" prefix="★ " label="Servizio" />
        </div>
      </div>

      {/* ===== DESTINATIONS HORIZONTAL SCROLL ===== */}
      <section id="destinazioni" className="py-[120px] lg:py-0">
        <div className="hidden lg:block">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-[120px]">
            <SectionTitle label="DESTINAZIONI" title="Le meraviglie dell'Arcipelago" subtitle="Ogni caletta racconta una storia" />
          </div>
          <HorizontalGallery destinations={destinations} />
        </div>
        {/* Mobile fallback */}
        <div className="lg:hidden">
          <div className="max-w-7xl mx-auto px-6">
            <SectionTitle label="DESTINAZIONI" title="Le meraviglie dell'Arcipelago" subtitle="Ogni caletta racconta una storia" />
            <div className="grid grid-cols-2 gap-3">
              {destinations.map((dest) => (
                <div
                  key={dest.name}
                  className="relative aspect-square overflow-hidden group destination-card cursor-pointer"
                  onClick={() => setSelectedDest(dest.key)}
                >
                  <Image src={dest.image} alt={dest.name} fill className="object-cover group-hover:scale-[1.04] transition-transform duration-600" sizes="50vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <h3 className="font-[Cormorant_Garamond] italic text-[18px] text-white">{dest.name}</h3>
                    <p className="text-[11px] font-[Jost] text-white/60">{dest.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="come-funziona" className="py-[120px] bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle label="COME FUNZIONA" title="Semplice come il mare" />

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-[60px] left-[12.5%] right-[12.5%] h-px bg-sky/20" />

            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease }}
              >
                <span className="absolute top-0 left-1/2 -translate-x-1/2 font-[Cormorant_Garamond] text-[80px] text-navy/[0.04] leading-none select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative z-10 pt-8">
                  <div className="w-[60px] h-[60px] rounded-full border border-sky/30 flex items-center justify-center mx-auto mb-6 bg-white">
                    <step.Icon size={24} strokeWidth={1} className="text-sky" />
                  </div>
                  <h3 className="font-[Cormorant_Garamond] italic text-[22px] text-navy mb-3">{step.title}</h3>
                  <p className="text-[14px] font-[Jost] font-light text-[#888] leading-[1.7] max-w-[220px] mx-auto">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="py-[120px] bg-cool-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <SectionTitle label="RECENSIONI" title="Cosa dicono i nostri ospiti" />
          <ReviewsCarousel reviews={reviewsData} />
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section className="py-[100px] bg-cool-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <SectionTitle label="TARIFFE" title="Prezzi chiari, nessuna sorpresa" />
          <p className="text-center text-[16px] font-[Jost] text-[#888] -mt-10 mb-[60px]">
            Intera imbarcazione in esclusiva &mdash; il prezzo &egrave; per la barca, non per persona
          </p>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Card 1 — Senza Skipper */}
            <motion.div
              className="bg-white border border-navy/10 rounded-[2px] p-10 lg:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
            >
              <p className="text-[10px] font-[Jost] tracking-[0.25em] uppercase text-[#888] mb-4">AUTONOMIA TOTALE</p>
              <h3 className="font-[Cormorant_Garamond] italic text-[36px] text-navy mb-6">Senza Skipper</h3>
              <div className="mb-2">
                <p className="text-[12px] font-[Jost] text-[#888]">a partire da</p>
                <p className="font-[Cormorant_Garamond] text-[72px] text-navy font-light leading-none">&euro;700</p>
                <p className="text-[13px] font-[Jost] text-[#888]">intera imbarcazione</p>
              </div>
              <p className="text-[12px] font-[Jost] text-sky mb-6">Prezzo fisso &mdash; quante persone vuoi</p>
              <div className="h-px bg-navy/[0.08] my-6" />
              <ul className="space-y-3 mb-6">
                {["Clubman 30 — Anno 2026", "2 x 300 HP", "Bagno a bordo", "Attrezzatura snorkeling", "Musica bluetooth", "Foto e video inclusi", "Partenza Pontile Albatros", "Courtesy car inclusa"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14px] font-[Jost] text-navy">
                    <Check size={16} className="text-sky flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-3 text-[14px] font-[Jost] text-[#ccc] mb-8">
                <X size={16} className="flex-shrink-0" />
                <span>Skipper (navigazione autonoma)</span>
              </div>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center border border-navy text-navy py-3.5 text-[13px] font-[Jost] font-semibold tracking-[0.1em] uppercase hover:bg-navy hover:text-white transition-colors"
              >
                Richiedi Disponibilit&agrave; &rarr;
              </a>
            </motion.div>

            {/* Card 2 — Con Skipper (FEATURED) */}
            <motion.div
              className="relative bg-white border-2 border-sky rounded-[2px] p-10 lg:p-12 md:-translate-y-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6, ease }}
            >
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky text-white text-[10px] font-[Jost] tracking-[0.2em] uppercase px-5 py-1.5 rounded-full whitespace-nowrap">
                PI&Ugrave; RICHIESTO
              </span>
              <p className="text-[10px] font-[Jost] tracking-[0.25em] uppercase text-sky mb-4">ESPERIENZA COMPLETA</p>
              <h3 className="font-[Cormorant_Garamond] italic text-[36px] text-navy mb-6">Con Skipper</h3>
              <div className="mb-2">
                <p className="text-[12px] font-[Jost] text-[#888]">a partire da</p>
                <p className="font-[Cormorant_Garamond] text-[72px] text-sky font-light leading-none">&euro;700</p>
                <p className="text-[13px] font-[Jost] text-[#888]">intera imbarcazione</p>
              </div>
              <p className="text-[12px] font-[Jost] text-sky mb-6">+ Natale a bordo con voi</p>
              <div className="h-px bg-navy/[0.08] my-6" />
              <ul className="space-y-3 mb-8">
                {["Clubman 30 — Anno 2026", "2 x 300 HP", "Bagno a bordo", "Skipper esperto Natale", "Aperitivo di benvenuto a bordo", "Attrezzatura snorkeling completa", "Musica bluetooth", "Foto e video professionali", "Calette segrete esclusive", "Partenza Pontile Albatros", "Courtesy car inclusa"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14px] font-[Jost] text-navy">
                    <Check size={16} className="text-sky flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/393880496719?text=Ciao%2C%20vorrei%20prenotare%20un'escursione%20con%20skipper"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-sky text-white py-3.5 text-[13px] font-[Jost] font-semibold tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors"
              >
                Prenota Con Skipper &rarr;
              </a>
            </motion.div>
          </div>

          <p className="text-center text-[13px] font-[Jost] text-[#888] mt-8">
            Il prezzo &egrave; per l&apos;intera imbarcazione Clubman 30, indipendentemente dal numero di persone. Contattaci per escursioni personalizzate e tariffe speciali.
          </p>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
        <Image
          src="/images/fleet/joker-780-02.jpg"
          alt="Prenota la tua avventura"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0" style={{ background: "rgba(10,22,40,0.75)" }} />
        <motion.div
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <p className="text-[11px] font-[Jost] font-semibold tracking-[0.3em] uppercase text-sky mb-6">
            PRONTO A PARTIRE?
          </p>
          <h2 className="font-[Cormorant_Garamond] italic text-[clamp(2.5rem,7vw,72px)] text-white font-light mb-5 max-w-4xl leading-[1.1]">
            La tua avventura inizia a Cannigione
          </h2>
          <p className="text-white/70 text-[18px] font-[Jost] font-light mb-10">
            Contattaci oggi &mdash; la courtesy car ti aspetta
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <MagneticButton
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky text-white px-10 py-4 text-[13px] font-[Jost] font-semibold tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors inline-block"
            >
              Scrivici su WhatsApp
            </MagneticButton>
            <MagneticButton
              href="mailto:info@cannigionexperience.com"
              className="border border-white/40 text-white px-10 py-4 text-[13px] font-[Jost] font-semibold tracking-[0.1em] uppercase hover:bg-white/10 transition-colors inline-block"
            >
              Invia un&apos;email
            </MagneticButton>
          </div>
        </motion.div>
      </section>

      {/* Destination modal (mobile fallback) */}
      {selectedDest && (
        <DestinationModal
          destination={selectedDest}
          onClose={() => setSelectedDest(null)}
        />
      )}
    </>
  );
}
