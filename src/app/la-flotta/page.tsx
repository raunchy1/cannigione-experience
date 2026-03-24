"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Zap, Gauge, Navigation, Bath, Shield, Sun, Waves, Anchor } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import MagneticButton from "@/components/MagneticButton";
import { useLanguage } from "@/lib/LanguageContext";

const ease = [0.16, 1, 0.3, 1] as const;
const heroClip = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0 },
  visible: (d: number) => ({
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    transition: { duration: 1.2, ease, delay: d },
  }),
};

export default function FlottaPage() {
  const { t, lang } = useLanguage();

  const WA_URL = `https://wa.me/393880496719?text=${encodeURIComponent(
    lang === 'it' 
      ? "Ciao, vorrei informazioni sul noleggio del Clubman 30"
      : "Hi, I'd like information about renting the Clubman 30"
  )}`;

  const specs = [
    { Icon: Zap, value: "2 x 300 HP", labelKey: "flotta_spec_twin" },
    { Icon: Gauge, value: "40+ knots", labelKey: "flotta_spec_speed" },
    { Icon: Navigation, value: "30 knots", labelKey: "flotta_spec_cruise" },
    { Icon: Bath, value: t('pricing_feature_bathroom'), labelKey: "flotta_spec_comfort" },
  ];

  const features = [
    { Icon: Sun, textKey: "flotta_feature_canopy" },
    { Icon: Shield, textKey: "flotta_feature_safety" },
    { Icon: Waves, textKey: "flotta_feature_ladder" },
    { Icon: Anchor, textKey: "flotta_feature_anchor" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] sm:h-[60vh] min-h-[350px] sm:min-h-[420px] overflow-hidden flex items-end">
        <Image src="/images/fleet/joker-780-01.jpg" alt="Clubman 30 — Cannigionexperience" fill className="object-cover" priority quality={90} sizes="100vw" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(10,22,40,0.8) 0%, transparent 60%)" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-20 pb-12 sm:pb-16 w-full">
          <motion.p
            className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.3em] sm:tracking-[0.35em] uppercase text-white/50 mb-3 sm:mb-4"
            variants={heroClip} initial="hidden" animate="visible" custom={0.2}
          >
            {t('flotta_hero_label')}
          </motion.p>
          <motion.h1
            className="font-[Cormorant_Garamond] italic text-[clamp(2.5rem,7vw,96px)] text-white font-light leading-[0.95]"
            variants={heroClip} initial="hidden" animate="visible" custom={0.5}
          >
            {t('flotta_hero_title')}
          </motion.h1>
          <motion.p
            className="font-[Jost] text-[14px] sm:text-[16px] text-white/60 mt-3 sm:mt-4"
            variants={heroClip} initial="hidden" animate="visible" custom={0.8}
          >
            {t('flotta_hero_subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-[60px] sm:py-[80px] lg:py-[100px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-start">
            {/* Images */}
            <div>
              <motion.div
                className="relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden mb-4 boat-image"
                initial={{ opacity: 0, scale: 1.05 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
              >
                <Image src="/images/fleet/joker-780-01.jpg" alt="Clubman 30" fill className="object-cover" sizes="50vw" />
              </motion.div>
              <motion.div
                className="relative h-[200px] sm:h-[250px] overflow-hidden boat-image"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.7, ease }}
              >
                <Image src="/images/fleet/joker-780-02.jpg" alt="Clubman 30 detail" fill className="object-cover" sizes="50vw" />
              </motion.div>
            </div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              <span className="inline-block bg-sky text-white text-[9px] sm:text-[10px] font-[Jost] tracking-[0.15em] sm:tracking-[0.2em] uppercase px-3 sm:px-4 py-1.5 rounded-full mb-5 sm:mb-6">
                {t('flotta_badge')}
              </span>
              <h2 className="font-[Cormorant_Garamond] italic text-[clamp(2rem,4.5vw,64px)] text-navy font-light mb-4 sm:mb-6">
                {t('flotta_title')}
              </h2>

              <p className="text-[14px] sm:text-[15px] font-[Jost] font-light text-[#555] leading-[1.8] mb-3 sm:mb-4">
                {t('flotta_body_1')}
              </p>
              <p className="text-[14px] sm:text-[15px] font-[Jost] font-light text-[#555] leading-[1.8] mb-8 sm:mb-10">
                {t('flotta_body_2')}
              </p>

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
                {specs.map((spec) => (
                  <div key={spec.labelKey} className="border border-sky/15 p-3 sm:p-4">
                    <spec.Icon size={20} strokeWidth={1} className="text-sky mb-2" />
                    <p className="text-[14px] sm:text-[15px] text-navy font-medium">{spec.value}</p>
                    <p className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#aaa]">{t(spec.labelKey)}</p>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-8 sm:mb-10">
                {features.map((f) => (
                  <div key={f.textKey} className="flex items-center gap-2 sm:gap-3 text-[13px] sm:text-[14px] text-[#555] font-light">
                    <f.Icon size={16} strokeWidth={1} className="text-sky flex-shrink-0" />
                    {t(f.textKey)}
                  </div>
                ))}
              </div>

              {/* Highlight box */}
              <div className="bg-sky/[0.06] border-l-[3px] border-sky px-4 sm:px-6 py-4 sm:py-5 mb-6 sm:mb-8">
                <p className="font-[Cormorant_Garamond] italic text-[18px] sm:text-[20px] text-navy leading-[1.5]">
                  {t('flotta_highlight')}
                </p>
              </div>

              <MagneticButton
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sky text-white px-8 sm:px-10 py-3.5 sm:py-4 text-[12px] sm:text-[13px] font-[Jost] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase hover:bg-sky-dark transition-colors inline-block"
              >
                {t('pricing_cta1')}
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Your Skipper */}
      <section className="bg-navy py-[80px] sm:py-[100px] lg:py-[120px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[60%_40%] gap-10 sm:gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              <p className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-sky mb-3 sm:mb-4">
                {t('skipper_label')}
              </p>
              <h2 className="font-[Cormorant_Garamond] italic text-[clamp(1.75rem,4vw,56px)] text-white font-light leading-[1.1] mb-4 sm:mb-6">
                {t('skipper_title')}
              </h2>
              <div className="w-[40px] sm:w-[50px] h-px bg-sky mb-6 sm:mb-8" />
              <div className="space-y-4 sm:space-y-5 text-[15px] sm:text-[16px] font-[Jost] font-light text-white/75 leading-[1.8] sm:leading-[1.9]">
                <p>{t('flotta_skipper_body_1')}</p>
                <p>{t('flotta_skipper_body_2')}</p>
              </div>

              <div className="mt-6 sm:mt-8 bg-sky/10 border-l-[3px] border-sky px-4 sm:px-6 py-4 sm:py-5">
                <p className="font-[Cormorant_Garamond] italic text-[18px] sm:text-[20px] text-white leading-[1.5]">
                  &ldquo;{t('flotta_skipper_quote')}&rdquo;
                </p>
                <p className="font-[Jost] text-[11px] sm:text-[12px] text-white/50 mt-2">
                  &mdash; emadiru &middot; Google 5/5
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

            <motion.div
              className="relative h-[350px] sm:h-[500px] lg:h-[600px] overflow-hidden boat-image order-first lg:order-last"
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
      <section className="bg-navy pt-0 pb-[60px] sm:pb-[100px]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8"><div className="h-px bg-white/[0.08] mb-[60px] sm:mb-[100px]" /></div>
        <motion.div className="max-w-3xl mx-auto px-4 sm:px-6 text-center"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
          <SectionTitle label={t('cta_label')} title={t('flotta_bottom_title')} light />
          <p className="text-white/50 text-base sm:text-lg mb-8 sm:mb-10 -mt-6 sm:-mt-10">{t('flotta_bottom_subtitle')}</p>
          <MagneticButton
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-3 bg-sky text-white px-8 sm:px-12 py-3.5 sm:py-4 text-base sm:text-lg font-[Jost] font-medium hover:bg-sky-dark transition-colors"
          >
            {t('flotta_cta')}
          </MagneticButton>
        </motion.div>
      </section>
    </>
  );
}
