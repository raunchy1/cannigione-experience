"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const ease = [0.16, 1, 0.3, 1] as const;

// Elegant yacht line art SVG
const BoatLineArt = () => (
  <svg
    viewBox="0 0 240 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[180px] sm:w-[200px] md:w-[280px] h-auto opacity-90"
  >
    {/* Main hull */}
    <path
      d="M15 55 Q40 68 120 68 Q200 68 225 55 L218 48 Q195 58 120 58 Q45 58 22 48 Z"
      stroke="currentColor"
      strokeWidth="0.8"
      fill="none"
    />
    {/* Deck line */}
    <path
      d="M28 45 Q60 50 120 50 Q180 50 212 45"
      stroke="currentColor"
      strokeWidth="0.5"
      fill="none"
    />
    {/* Cabin */}
    <path
      d="M55 45 L62 28 L145 28 L152 45"
      stroke="currentColor"
      strokeWidth="0.6"
      fill="none"
    />
    {/* Upper cabin */}
    <path
      d="M68 28 L73 20 L134 20 L139 28"
      stroke="currentColor"
      strokeWidth="0.5"
      fill="none"
    />
    {/* Flybridge */}
    <path
      d="M95 20 L98 12 L125 12 L128 20"
      stroke="currentColor"
      strokeWidth="0.4"
      fill="none"
    />
    {/* Windshield */}
    <path
      d="M145 28 L150 32 L155 42"
      stroke="currentColor"
      strokeWidth="0.4"
      fill="none"
    />
    {/* Mast and antenna */}
    <line x1="155" y1="28" x2="155" y2="5" stroke="currentColor" strokeWidth="0.4" />
    <line x1="152" y1="10" x2="162" y2="7" stroke="currentColor" strokeWidth="0.3" />
    <line x1="152" y1="15" x2="160" y2="13" stroke="currentColor" strokeWidth="0.3" />
    {/* Hull detail lines */}
    <line x1="50" y1="55" x2="190" y2="55" stroke="currentColor" strokeWidth="0.3" />
    <line x1="38" y1="61" x2="202" y2="61" stroke="currentColor" strokeWidth="0.3" />
    {/* Windows */}
    <rect x="78" y="32" width="18" height="8" stroke="currentColor" strokeWidth="0.3" fill="none" />
    <rect x="102" y="32" width="18" height="8" stroke="currentColor" strokeWidth="0.3" fill="none" />
    <rect x="126" y="32" width="12" height="8" stroke="currentColor" strokeWidth="0.3" fill="none" />
    {/* Water lines */}
    <path
      d="M8 62 Q20 59 32 62 Q44 65 56 62"
      stroke="currentColor"
      strokeWidth="0.3"
      fill="none"
      opacity="0.5"
    />
    <path
      d="M184 62 Q196 59 208 62 Q220 65 232 62"
      stroke="currentColor"
      strokeWidth="0.3"
      fill="none"
      opacity="0.5"
    />
    {/* Railing details */}
    <path
      d="M55 42 Q87 44 120 44 Q153 44 185 42"
      stroke="currentColor"
      strokeWidth="0.3"
      fill="none"
      opacity="0.6"
    />
  </svg>
);

export default function Footer() {
  const { t, lang } = useLanguage();

  const WA_URL = `https://wa.me/393880496719?text=${encodeURIComponent(
    lang === 'it' 
      ? "Ciao, vorrei informazioni sul noleggio barche a Cannigione"
      : "Hi, I'd like information about boat rental in Cannigione"
  )}`;

  const navLinks = [
    { href: "/", labelKey: "footer_nav_home" },
    { href: "/la-flotta", labelKey: "nav_flotta" },
    { href: "/#destinazioni", labelKey: "nav_destinazioni" },
    { href: "/blog", labelKey: "nav_blog" },
    { href: "/contatti", labelKey: "nav_contatti" },
  ];

  return (
    <footer className="bg-navy text-white/60">
      {/* Top — large boat etching */}
      <div className="pt-12 sm:pt-20 pb-6 sm:pb-8 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="text-white/80 mb-4 sm:mb-6"
        >
          <BoatLineArt />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="font-[Cormorant_Garamond] italic text-[32px] sm:text-[40px] md:text-[56px] text-white font-light tracking-wide"
        >
          Cannigionexperience
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-[Jost] text-[13px] sm:text-[14px] text-sky tracking-[0.08em] sm:tracking-[0.1em] mt-2 sm:mt-3"
        >
          Pontile Albatros &middot; Cannigione &middot; Sardinia
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="h-px bg-sky mx-auto mt-6 sm:mt-8"
        />
      </div>

      {/* Middle — 3 columns */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Contacts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.2em] sm:tracking-[0.25em] uppercase text-white/40 mb-4 sm:mb-5">
              {t('footer_contact')}
            </p>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[14px] sm:text-[15px] text-white/70 hover:text-[#25D366] transition-colors mb-3"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              +39 388 049 6719
            </a>
            <a
              href="mailto:info@cannigionexperience.com"
              className="block text-[14px] sm:text-[15px] text-white/60 hover:text-sky transition-colors mb-3"
            >
              info@cannigionexperience.com
            </a>
            <p className="text-[12px] sm:text-[13px] text-white/40">
              Via Lungomare A. Doria<br />
              07021 Cannigione OT
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:items-center"
          >
            <p className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.2em] sm:tracking-[0.25em] uppercase text-white/40 mb-4 sm:mb-5">
              {t('footer_navigation')}
            </p>
            <nav className="flex flex-col gap-2 sm:gap-2.5">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-[14px] sm:text-[15px] text-white/60 hover:text-sky transition-colors"
                >
                  {t(l.labelKey)}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:items-end"
          >
            <p className="text-[10px] sm:text-[11px] font-[Jost] font-semibold tracking-[0.2em] sm:tracking-[0.25em] uppercase text-white/40 mb-4 sm:mb-5">
              {t('footer_availability')}
            </p>
            <p className="text-[14px] sm:text-[15px] text-white/70 mb-2">{t('footer_season')}</p>
            <p className="text-[14px] sm:text-[15px] text-white/70 mb-2">
              {lang === 'it' ? 'Aperto tutti i giorni' : 'Open every day'}
            </p>
            <p className="text-[12px] sm:text-[13px] text-white/40 mb-4">{t('footer_hours')}</p>
            <a
              href="https://www.booking.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] sm:text-[13px] text-sky hover:text-white transition-colors"
            >
              {t('footer_booking')}
            </a>
            {/* Trust Badges */}
            <div className="flex gap-2 flex-wrap mt-3">
              <a
                href="https://www.google.com/maps/search/Cannigionexperience"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 font-jost text-[11px] text-white/60 hover:text-white hover:border-white/30 transition-colors"
              >
                <span className="text-sky">★</span> Google 5.0
              </a>
              <a
                href="https://www.tripadvisor.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 font-jost text-[11px] text-white/60 hover:text-white hover:border-[#00AA6C]/30 transition-colors"
              >
                <span className="text-[#00AA6C]">●</span> TripAdvisor ★★★★★
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-3">
          <span className="text-[10px] sm:text-[11px] text-white/25">
            {t('footer_rights')}
          </span>
          <span className="text-[10px] sm:text-[11px] text-white/25">
            {lang === 'it' ? 'Design & Sviluppo con cura per il mare' : 'Design & Development with care for the sea'}
          </span>
        </div>
      </div>
    </footer>
  );
}
