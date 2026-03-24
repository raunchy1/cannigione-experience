"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Anchor, User, Car, Phone, CalendarCheck, Wine, Waves, Music, Camera, Star, Check, Info } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import Marquee from "@/components/Marquee";
import Counter from "@/components/Counter";
import HorizontalGallery from "@/components/HorizontalGallery";
import MagneticButton from "@/components/MagneticButton";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import GoogleReviews from "@/components/GoogleReviews";
import DestinationModal from "@/components/DestinationModal";
import BookingCalendar from "@/components/BookingCalendar";
import { useLanguage } from "@/lib/LanguageContext";
import { blogPosts } from "@/data/blog";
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

export default function HomePage() {
  const { t, lang } = useLanguage();
  const [selectedDest, setSelectedDest] = useState<string | null>(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const arrowOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const WA_URL = `https://wa.me/393880496719?text=${encodeURIComponent(
    lang === 'it' 
      ? "Ciao, vorrei informazioni sul noleggio barche a Cannigione"
      : "Hi, I'd like information about boat rental in Cannigione"
  )}`;

  const services = [
    {
      image: "/images/fleet/joker-650-01.jpg",
      Icon: Anchor,
      titleKey: "service_1_title",
      bodyKey: "service_1_desc",
    },
    {
      image: "/images/fleet/joker-780-03.jpg",
      Icon: User,
      titleKey: "service_2_title",
      bodyKey: "service_2_desc",
    },
    {
      image: "/images/fleet/joker-780-01.jpg",
      Icon: Car,
      titleKey: "service_3_title",
      bodyKey: "service_3_desc",
    },
  ];

  const destinations = [
    { nameKey: "dest_maddalena", subtitleKey: "dest_maddalena_sub", image: "/images/destinations/maddalena.webp", key: "maddalena" },
    { nameKey: "dest_spargi", subtitleKey: "dest_spargi_sub", image: "/images/destinations/spargi.jpeg", key: "spargi" },
    { nameKey: "dest_budelli", subtitleKey: "dest_budelli_sub", image: "/images/destinations/budelli.jpg", key: "budelli" },
    { nameKey: "dest_santamaria", subtitleKey: "dest_santamaria_sub", image: "/images/destinations/santamaria.jpg", key: "santamaria" },
    { nameKey: "dest_caprera", subtitleKey: "dest_caprera_sub", image: "/images/destinations/caprera.webp", key: "caprera" },
    { nameKey: "dest_coticcio", subtitleKey: "dest_coticcio_sub", image: "/images/destinations/coticcio.jpg", key: "coticcio" },
  ];

  const steps = [
    { Icon: Phone, titleKey: "how_step_1", bodyKey: "how_step_1_desc" },
    { Icon: CalendarCheck, titleKey: "how_step_2", bodyKey: "how_step_2_desc" },
    { Icon: Car, titleKey: "how_step_3", bodyKey: "how_step_3_desc" },
    { Icon: Anchor, titleKey: "how_step_4", bodyKey: "how_step_4_desc" },
  ];

  const onboardServices = [
    { Icon: Wine, titleKey: "onboard_1_title", bodyKey: "onboard_1_desc" },
    { Icon: Waves, titleKey: "onboard_2_title", bodyKey: "onboard_2_desc" },
    { Icon: Music, titleKey: "onboard_3_title", bodyKey: "onboard_3_desc" },
    { Icon: Camera, titleKey: "onboard_4_title", bodyKey: "onboard_4_desc" },
    { Icon: Anchor, titleKey: "onboard_5_title", bodyKey: "onboard_5_desc" },
    { Icon: Star, titleKey: "onboard_6_title", bodyKey: "onboard_6_desc" },
  ];

  const pricingFeaturesWithSkipper = [
    "pricing_feature_boat",
    "pricing_feature_hp",
    "pricing_feature_passengers_7",
    "pricing_feature_skipper",
    "pricing_feature_aperitif",
    "pricing_feature_equipment",
    "pricing_feature_pro_photos",
    "pricing_feature_coves",
    "pricing_courtesy_car",
  ];

  return (
    <>
      {/* ===== HERO ===== */}
      <section ref={heroRef} className="relative h-[100dvh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY, scale: heroScale }}>
          <Image
            src="/images/hero-background.webp"
            alt="La Maddalena Lagoon — Cannigionexperience"
            fill
            className="object-cover"
            priority
            quality={90}
            sizes="100vw"
          />
        </motion.div>
        {/* Gradient overlays */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,22,40,0.25) 0%, transparent 50%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(10,22,40,0.85) 0%, transparent 55%)" }} />

        <div className="relative z-10 h-full flex flex-col justify-end px-4 sm:px-6 lg:px-12 xl:px-20 pb-12 sm:pb-16 lg:pb-24 max-w-5xl">
          {/* Location label */}
          <motion.p
            className="inline-flex w-fit text-[10px] sm:text-[11px] md:text-[13px] font-[Jost] font-medium tracking-[0.2em] sm:tracking-[0.25em] uppercase text-white/90 mb-4 sm:mb-5 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full"
            variants={heroClip} initial="hidden" animate="visible" custom={0.2}
          >
            {t('hero_label')}
          </motion.p>

          {/* Main title */}
          <motion.h1
            className="mb-3 sm:mb-4"
            style={{ hyphens: "none", WebkitHyphens: "none", wordBreak: "keep-all" }}
          >
            <motion.span
              className="font-[Cormorant_Garamond] italic text-[clamp(40px,10vw,130px)] font-light text-white leading-[0.88] block"
              variants={heroClip} initial="hidden" animate="visible" custom={0.5}
            >
              Cannigione
            </motion.span>
            <motion.span
              className="font-[Cormorant_Garamond] italic text-[clamp(40px,10vw,130px)] font-light text-white leading-[0.88] block"
              variants={heroClip} initial="hidden" animate="visible" custom={0.65}
            >
              experience
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="font-[Cormorant_Garamond] text-[clamp(1rem,2.5vw,32px)] text-white/80 mb-4 sm:mb-6"
            variants={heroClip} initial="hidden" animate="visible" custom={1.1}
          >
            {t('hero_subtitle')}
          </motion.p>

          {/* Rating badge */}
          <motion.div
            className="flex items-center gap-2 mb-6 sm:mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.6, ease }}
          >
            <span className="flex items-center gap-1 text-white">
              <Star size={16} fill="white" strokeWidth={0} />
              <span className="font-[Jost] text-[14px] font-semibold">5.0</span>
            </span>
            <span className="text-white/50">&middot;</span>
            <span className="font-[Jost] text-[13px] text-white/70">{t('hero_rating')}</span>
            <span className="text-white/50">&middot;</span>
            <span className="font-[Jost] text-[13px] text-white/70">Google</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-3 sm:gap-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.7, ease }}
          >
            <MagneticButton href="#flotta" className="border border-white/50 text-white px-6 sm:px-8 py-3 sm:py-3.5 text-[11px] sm:text-[12px] font-[Jost] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase hover:bg-white/10 transition-colors inline-block">
              {t('hero_cta_1')}
            </MagneticButton>
            <MagneticButton href="/contatti"
              className="bg-sky text-white px-6 sm:px-8 py-3 sm:py-3.5 text-[11px] sm:text-[12px] font-[Jost] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors inline-block">
              {t('hero_cta_2')}
            </MagneticButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center"
          style={{ opacity: arrowOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
        >
          <motion.div
            className="w-px h-[40px] sm:h-[60px] bg-white/30 relative overflow-hidden"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            style={{ transformOrigin: "top" }}
          >
            <motion.div
              className="absolute top-0 left-0 w-full h-[20px] bg-white"
              animate={{ y: [0, 60, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            />
          </motion.div>
          <span className="font-[Jost] text-[9px] sm:text-[10px] text-white/40 tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-2 sm:mt-3">{t('hero_scroll')}</span>
        </motion.div>
      </section>

      {/* ===== MARQUEE ===== */}
      <Marquee />

      {/* ===== SERVICES INTRO ===== */}
      <section className="py-[80px] sm:py-[100px] lg:py-[120px] bg-cool-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label={t('services_label')} title={t('services_title')} />

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {services.map((s, i) => (
              <motion.div
                key={s.titleKey}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease }}
              >
                <div className="relative h-[220px] sm:h-[250px] lg:h-[280px] overflow-hidden mb-4 sm:mb-6 boat-image">
                  <Image
                    src={s.image}
                    alt={t(s.titleKey)}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="border-b-2 border-transparent group-hover:border-sky transition-colors duration-300 pb-4 sm:pb-6">
                  <s.Icon size={28} strokeWidth={1} className="text-sky mb-4" />
                  <h3 className="font-[Cormorant_Garamond] italic text-[20px] sm:text-[24px] text-navy mb-3">{t(s.titleKey)}</h3>
                  <p className="text-[14px] sm:text-[15px] font-[Jost] font-light text-[#666] leading-[1.7]">{t(s.bodyKey)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ONBOARD SERVICES (DARK) ===== */}
      <section className="bg-navy py-[80px] sm:py-[100px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label={t('onboard_label')} title={t('onboard_title')} light />
          <p className="text-center text-[16px] sm:text-[18px] font-[Jost] text-white/60 -mt-8 sm:-mt-10 mb-[40px] sm:mb-[60px] px-4">
            {t('onboard_subtitle')}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {onboardServices.map((s, i) => (
              <motion.div
                key={s.titleKey}
                className="flex flex-col items-center text-center px-4 sm:px-5 py-6 sm:py-8 border border-sky/[0.15] rounded-[2px] hover:border-sky/40 hover:bg-sky/[0.04] transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease }}
              >
                <s.Icon size={28} strokeWidth={1} className="text-sky mb-4 sm:mb-5" />
                <h3 className="font-[Cormorant_Garamond] italic text-[20px] sm:text-[22px] text-white mb-2 sm:mb-2.5">{t(s.titleKey)}</h3>
                <p className="text-[13px] sm:text-[14px] font-[Jost] text-white/55 leading-[1.7]">{t(s.bodyKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FLEET PREVIEW — CLUBMAN 30 ===== */}
      <section id="flotta" className="py-[80px] sm:py-[100px] lg:py-[120px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[55%_45%] gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              <p className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-sky mb-4">
                {t('fleet_label')}
              </p>
              <h2 className="font-[Cormorant_Garamond] italic text-[clamp(2rem,5vw,64px)] text-navy font-light leading-[1.05] mb-4">
                {t('fleet_title').split('\n').map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </h2>
              <span className="inline-block bg-sky text-white text-[9px] sm:text-[10px] font-[Jost] tracking-[0.15em] sm:tracking-[0.2em] uppercase px-3 sm:px-4 py-1.5 rounded-full mb-6">
                {t('fleet_badge')}
              </span>

              {/* Specs */}
              <motion.div className="grid grid-cols-4 gap-2 sm:gap-4 mb-6 sm:mb-8"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.5 }}>
                <div className="text-center">
                  <p className="font-[Cormorant_Garamond] text-[22px] sm:text-[28px] text-navy font-light">2&times;300</p>
                  <p className="text-[10px] sm:text-[11px] font-[Jost] text-[#888] uppercase tracking-wide">{t('fleet_stat_hp')}</p>
                </div>
                <div className="text-center">
                  <p className="font-[Cormorant_Garamond] text-[22px] sm:text-[28px] text-navy font-light">40+</p>
                  <p className="text-[10px] sm:text-[11px] font-[Jost] text-[#888] uppercase tracking-wide">{t('fleet_stat_knots')}</p>
                </div>
                <div className="text-center">
                  <p className="font-[Cormorant_Garamond] text-[22px] sm:text-[28px] text-navy font-light">&euro;700</p>
                  <p className="text-[10px] sm:text-[11px] font-[Jost] text-[#888] uppercase tracking-wide">{t('fleet_stat_price')}</p>
                </div>
                <div className="text-center">
                  <p className="font-[Cormorant_Garamond] text-[22px] sm:text-[28px] text-navy font-light">5.0</p>
                  <p className="text-[10px] sm:text-[11px] font-[Jost] text-[#888] uppercase tracking-wide">{t('fleet_stat_rating')}</p>
                </div>
              </motion.div>

              <motion.p
                className="text-[14px] sm:text-[15px] font-[Jost] font-light text-[#3A3A3A] leading-[1.8] mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.7, ease }}
              >
                {t('fleet_body')}
              </motion.p>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
                <Link href="/la-flotta" className="text-[12px] sm:text-[13px] font-[Jost] font-semibold tracking-[0.06em] sm:tracking-[0.08em] uppercase text-sky hover:text-navy transition-colors">
                  {t('fleet_cta')}
                </Link>
              </motion.div>
            </motion.div>

            {/* Images - stacked */}
            <motion.div
              className="relative order-first lg:order-last"
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease }}
            >
              <div className="relative h-[300px] sm:h-[400px] lg:h-[520px] overflow-hidden boat-image">
                <Image 
                  src="/images/fleet/joker-780-01.jpg" 
                  alt="Clubman 30 — Cannigionexperience" 
                  fill 
                  className="object-cover" 
                  sizes="(max-width: 1024px) 100vw, 45vw" 
                />
              </div>
              {/* Overlapping secondary image */}
              <div className="absolute -bottom-4 sm:-bottom-8 -left-4 sm:-left-8 w-[50%] sm:w-[60%] h-[140px] sm:h-[200px] overflow-hidden border-4 border-white shadow-xl hidden sm:block boat-image">
                <Image 
                  src="/images/fleet/joker-780-03.jpg" 
                  alt="Clubman 30 details" 
                  fill 
                  className="object-cover" 
                  sizes="30vw" 
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== SKIPPER SECTION ===== */}
      <section className="bg-navy py-[80px] sm:py-[100px] lg:py-[120px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[55%_45%] gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              <p className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-sky mb-4">
                {t('skipper_label')}
              </p>
              <h2 className="font-[Cormorant_Garamond] italic text-[clamp(1.75rem,4vw,56px)] text-white font-light leading-[1.1] mb-4 sm:mb-6">
                {t('skipper_title')}
              </h2>
              <div className="w-[40px] sm:w-[50px] h-px bg-sky mb-6 sm:mb-8" />
              <div className="space-y-4 sm:space-y-5 text-[15px] sm:text-[16px] font-[Jost] font-light text-white/75 leading-[1.8] sm:leading-[1.9]">
                <p>{t('skipper_body_1')}</p>
                <p>{t('skipper_body_2')}</p>
              </div>

              {/* Testimonial highlight */}
              <div className="mt-6 sm:mt-8 bg-sky/10 border-l-[3px] border-sky px-4 sm:px-6 py-4 sm:py-5">
                <p className="font-[Cormorant_Garamond] italic text-[18px] sm:text-[20px] text-white leading-[1.5]">
                  {t('skipper_quote')}
                </p>
                <p className="font-[Jost] text-[11px] sm:text-[12px] text-white/50 mt-2">
                  {t('skipper_quote_author')}
                </p>
              </div>

              <div className="mt-6 sm:mt-8">
                <MagneticButton
                  href={`https://wa.me/393880496719?text=${encodeURIComponent(
                    lang === 'it' 
                      ? "Ciao Natale, vorrei prenotare un'escursione con skipper"
                      : "Hi Natale, I'd like to book an excursion with skipper"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sky text-white px-8 sm:px-10 py-3.5 sm:py-4 text-[12px] sm:text-[13px] font-[Jost] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors inline-block"
                >
                  {t('skipper_cta')}
                </MagneticButton>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              className="relative h-[350px] sm:h-[500px] lg:h-[650px] overflow-hidden boat-image"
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

      {/* ===== DESTINATIONS HORIZONTAL SCROLL ===== */}
      <section id="destinazioni" className="py-[80px] sm:py-[100px] lg:py-0 bg-cool-white">
        <div className="hidden lg:block">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-[100px] lg:pt-[120px]">
            <SectionTitle label={t('dest_label')} title={t('dest_title')} />
          </div>
          <HorizontalGallery 
            destinations={destinations.map(d => ({
              ...d,
              name: t(d.nameKey),
              subtitle: t(d.subtitleKey),
            }))} 
          />
        </div>
        {/* Mobile fallback */}
        <div className="lg:hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionTitle label={t('dest_label')} title={t('dest_title')} />
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {destinations.map((dest) => (
                <div
                  key={dest.key}
                  className="relative aspect-square overflow-hidden group destination-card cursor-pointer"
                  onClick={() => setSelectedDest(dest.key)}
                >
                  <Image src={dest.image} alt={t(dest.nameKey)} fill className="object-cover group-hover:scale-[1.04] transition-transform duration-600" sizes="50vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3">
                    <h3 className="font-[Cormorant_Garamond] italic text-[16px] sm:text-[18px] text-white">{t(dest.nameKey)}</h3>
                    <p className="text-[10px] sm:text-[11px] font-[Jost] text-white/60">{t(dest.subtitleKey)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="come-funziona" className="py-[80px] sm:py-[100px] lg:py-[120px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label={t('how_label')} title={t('how_title')} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-[60px] left-[12.5%] right-[12.5%] h-px bg-sky/20" />

            {steps.map((step, i) => (
              <motion.div
                key={step.titleKey}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease }}
              >
                <span className="absolute top-0 left-1/2 -translate-x-1/2 font-[Cormorant_Garamond] text-[60px] sm:text-[80px] text-navy/[0.04] leading-none select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative z-10 pt-6 sm:pt-8">
                  <div className="w-[50px] sm:w-[60px] h-[50px] sm:h-[60px] rounded-full border border-sky/30 flex items-center justify-center mx-auto mb-4 sm:mb-6 bg-white">
                    <step.Icon size={20} strokeWidth={1} className="text-sky" />
                  </div>
                  <h3 className="font-[Cormorant_Garamond] italic text-[20px] sm:text-[22px] text-navy mb-2 sm:mb-3">{t(step.titleKey)}</h3>
                  <p className="text-[13px] sm:text-[14px] font-[Jost] font-light text-[#888] leading-[1.7] max-w-[220px] mx-auto">{t(step.bodyKey)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== REVIEWS (GOOGLE + TRIPADVISOR) ===== */}
      <GoogleReviews />

      {/* ===== PRICING ===== */}
      <section className="py-[80px] sm:py-[100px] bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label={t('pricing_label')} title={t('pricing_title')} />
          <p className="text-center text-[14px] sm:text-[16px] font-[Jost] text-[#888] -mt-8 sm:-mt-10 mb-[40px] sm:mb-[60px] px-4">
            {t('pricing_subtitle')}
          </p>

          <div className="max-w-md mx-auto">
            {/* Card — With Skipper (ONLY OPTION) */}
            <motion.div
              className="relative bg-white border-2 border-sky rounded-[2px] p-6 sm:p-10 lg:p-12 md:-translate-y-2 shadow-xl shadow-sky/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6, ease }}
            >
              <span className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 bg-sky text-white text-[9px] sm:text-[10px] font-[Jost] tracking-[0.15em] sm:tracking-[0.2em] uppercase px-4 sm:px-5 py-1 sm:py-1.5 rounded-full whitespace-nowrap">
                {t('pricing_card2_badge')}
              </span>
              <p className="text-[9px] sm:text-[10px] font-[Jost] tracking-[0.2em] sm:tracking-[0.25em] uppercase text-sky mb-4">COMPLETE EXPERIENCE</p>
              <h3 className="font-[Cormorant_Garamond] italic text-[30px] sm:text-[36px] text-navy mb-6">{t('pricing_card2_title')}</h3>
              <div className="mb-2">
                <p className="text-[11px] sm:text-[12px] font-[Jost] text-[#888]">{t('pricing_from')}</p>
                <p className="font-[Cormorant_Garamond] text-[56px] sm:text-[72px] text-sky font-light leading-none">&euro;700</p>
                <p className="text-[12px] sm:text-[13px] font-[Jost] text-[#888]">{t('pricing_per')}</p>
              </div>
              <p className="text-[11px] sm:text-[12px] font-[Jost] text-sky mb-6">{t('pricing_includes_skipper')}</p>
              <div className="h-px bg-navy/[0.08] my-4 sm:my-6" />
              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {pricingFeaturesWithSkipper.map((key) => (
                  <li key={key} className="flex items-center gap-3 text-[13px] sm:text-[14px] font-[Jost] text-navy">
                    <Check size={16} className="text-sky flex-shrink-0" />
                    {t(key)}
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/393880496719?text=${encodeURIComponent(
                  lang === 'it' 
                    ? "Ciao, vorrei prenotare un'escursione con skipper"
                    : "Hi, I'd like to book an excursion with skipper"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-sky text-white py-3 sm:py-3.5 text-[12px] sm:text-[13px] font-[Jost] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors"
              >
                {t('pricing_cta2')}
              </a>
            </motion.div>
          </div>

          <p className="text-center text-[12px] sm:text-[13px] font-[Jost] text-[#888] mt-6 sm:mt-8 px-4">
            {t('pricing_note')}
          </p>
        </div>
      </section>

      {/* ===== BOOKING CALENDAR ===== */}
      <section className="py-[80px] sm:py-[100px] lg:py-[120px] bg-cool-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label={t('booking_label')} title={t('booking_title')} />
          <p className="text-center font-[Jost] text-[15px] sm:text-[16px] text-navy/55 -mt-6 sm:-mt-10 mb-10 sm:mb-12 px-4">
            {t('booking_subtitle')}
          </p>
          <BookingCalendar />
        </div>
      </section>

      {/* ===== BLOG PREVIEW ===== */}
      <section className="py-[80px] sm:py-[100px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            label="BLOG" 
            title={lang === 'it' ? 'Dal nostro Blog' : lang === 'de' ? 'Aus unserem Blog' : 'From our Blog'} 
          />
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 -mt-6 sm:-mt-10">
            {blogPosts.slice(0, 3).map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease }}
              >
                <Link href={`/blog/${post.slug}`} className="group">
                  <div className="bg-white border border-navy/5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="h-[180px] overflow-hidden relative">
                      <img
                        src={post.image}
                        alt={post[lang].title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="font-jost text-[10px] tracking-[0.25em] uppercase text-sky mb-2">
                        {post[lang].category}
                      </p>
                      <h3 className="font-cormorant italic font-normal text-lg text-navy leading-tight mb-2 line-clamp-2">
                        {post[lang].title}
                      </h3>
                      <p className="font-jost text-sm text-navy/55 line-clamp-2">
                        {post[lang].excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link 
              href="/blog" 
              className="text-[12px] sm:text-[13px] font-jost font-semibold tracking-[0.06em] sm:tracking-[0.08em] uppercase text-sky hover:text-navy transition-colors"
            >
              {lang === 'it' ? 'Leggi tutti gli articoli →' : lang === 'de' ? 'Alle Artikel lesen →' : 'Read all articles →'}
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative h-[500px] sm:h-[600px] lg:h-[700px] overflow-hidden">
        <Image
          src="/images/fleet/joker-780-02.jpg"
          alt="Book your adventure"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0" style={{ background: "rgba(10,22,40,0.75)" }} />
        <motion.div
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <p className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-sky mb-4 sm:mb-6">
            {t('cta_label')}
          </p>
          <h2 className="font-[Cormorant_Garamond] italic text-[clamp(2rem,6vw,72px)] text-white font-light mb-4 sm:mb-5 max-w-4xl leading-[1.1] px-2">
            {t('cta_title')}
          </h2>
          <p className="text-white/70 text-[16px] sm:text-[18px] font-[Jost] font-light mb-8 sm:mb-10 px-4">
            {t('cta_subtitle')}
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
            <MagneticButton
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky text-white px-8 sm:px-10 py-3.5 sm:py-4 text-[12px] sm:text-[13px] font-[Jost] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors inline-flex items-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {t('cta_whatsapp')}
            </MagneticButton>
            <MagneticButton
              href="mailto:info@cannigionexperience.com"
              className="border border-white/40 text-white px-8 sm:px-10 py-3.5 sm:py-4 text-[12px] sm:text-[13px] font-[Jost] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase hover:bg-white/10 transition-colors inline-flex items-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.5">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="M2 5l10 7 10-7" />
              </svg>
              {t('cta_email')}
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
